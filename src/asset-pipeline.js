import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { HDRLoader } from 'three/addons/loaders/HDRLoader.js';

/**
 * Plug-and-play UE5-grade .glb & .hdr Real Asset Pipeline:
 * 1. Auto-loads enabled models/HDRI from /assets/manifest.json on startup.
 * 2. Supports instant live browser Drag-and-Drop or File Picker hot-swapping of any
 *    .glb / .gltf 3D model or 360° .hdr sky/lighting map with auto-scaling & AnimationMixer!
 */
export function createAssetPipeline(scene, renderer, { onHdrLoaded, onAssetToast } = {}) {
  const mixers = [];
  const loadedRoots = [];
  const base = import.meta.env.BASE_URL || '/';
  const gltfLoader = new GLTFLoader();
  const rgbeLoader = new HDRLoader();
  let dropSlotIndex = 0;

  function fitModel(model, targetHeight, targetPos = [0, 0, 0], rotY = 0) {
    const box = new THREE.Box3().setFromObject(model);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);
    const scale = size.y > 0.001 ? targetHeight / size.y : 1;
    model.scale.setScalar(scale);
    model.position.set(
      targetPos[0] - center.x * scale,
      targetPos[1] - box.min.y * scale,
      targetPos[2] - center.z * scale,
    );
    model.rotation.y = rotY;
    model.traverse((node) => {
      if (node.isMesh) {
        node.castShadow = true;
        node.receiveShadow = true;
        if (node.material) {
          const mats = Array.isArray(node.material) ? node.material : [node.material];
          mats.forEach((m) => {
            if ('envMapIntensity' in m) m.envMapIntensity = 1.1;
          });
        }
      }
    });
  }

  function applyHdrTexture(hdrTex, useAsBackground = false, blur = 0.02, intensity = 0.78) {
    hdrTex.mapping = THREE.EquirectangularReflectionMapping;
    const pmrem = new THREE.PMREMGenerator(renderer);
    pmrem.compileEquirectangularShader();
    const envRT = pmrem.fromEquirectangular(hdrTex);
    scene.environment = envRT.texture;
    if (useAsBackground) {
      scene.background = hdrTex;
      scene.backgroundBlurriness = blur;
      scene.backgroundIntensity = intensity;
    }
    pmrem.dispose();
    onHdrLoaded?.(hdrTex);
  }

  function loadLocalFile(file) {
    if (!file) return;
    const name = file.name.toLowerCase();
    const url = URL.createObjectURL(file);
    if (name.endsWith('.hdr')) {
      rgbeLoader.load(
        url,
        (hdrTex) => {
          applyHdrTexture(hdrTex, false, 0.02, 0.78);
          URL.revokeObjectURL(url);
          onAssetToast?.('Đã bật ánh sáng HDRI', `Đã áp dụng ${file.name} phản chiếu kim loại và băng tuyết`);
        },
        undefined,
        () => {
          URL.revokeObjectURL(url);
          onAssetToast?.('Không tải được HDRI', 'Hãy chọn tệp Radiance 360° (.hdr)');
        },
      );
      return;
    }
    if (name.endsWith('.glb') || name.endsWith('.gltf')) {
      gltfLoader.load(
        url,
        (gltf) => {
          const model = gltf.scene;
          const slots = [
            [0, 0.08, 7.6, 4.2, 0],
            [-6.4, 0.06, 9.2, 3.6, 0.5],
            [6.6, 0.06, 9.0, 3.6, -0.5],
          ];
          const slot = slots[dropSlotIndex % slots.length];
          dropSlotIndex += 1;
          fitModel(model, slot[3], [slot[0], slot[1], slot[2]], slot[4]);
          scene.add(model);
          loadedRoots.push(model);
          if (gltf.animations?.length) {
            const mixer = new THREE.AnimationMixer(model);
            gltf.animations.forEach((clip) => mixer.clipAction(clip).play());
            mixers.push(mixer);
          }
          URL.revokeObjectURL(url);
          onAssetToast?.('Đã nhập mô hình 3D', `Đã đưa ${file.name} vào cảnh và tự chỉnh ánh sáng`);
        },
        undefined,
        () => {
          URL.revokeObjectURL(url);
          onAssetToast?.('Không tải được mô hình 3D', 'Hãy kéo vào một tệp .glb chứa đầy đủ tài nguyên');
        },
      );
      return;
    }
    URL.revokeObjectURL(url);
    onAssetToast?.('Định dạng không hỗ trợ', 'Kéo mô hình .glb, .gltf hoặc ảnh môi trường .hdr vào cảnh');
  }

  async function init() {
    let manifest;
    try {
      const res = await fetch(`${base}assets/manifest.json`);
      if (!res.ok) return;
      manifest = await res.json();
    } catch {
      return;
    }

    if (manifest?.hdri?.enabled && manifest.hdri.file) {
      rgbeLoader.load(`${base}assets/${manifest.hdri.file}`, (hdrTex) => {
        applyHdrTexture(
          hdrTex,
          manifest.hdri.useAsBackground !== false,
          manifest.hdri.backgroundBlurriness ?? 0.02,
          manifest.hdri.backgroundIntensity ?? 0.78,
        );
      }, undefined, () => {});
    }

    const models = Array.isArray(manifest?.models) ? manifest.models : [];
    models.forEach((entry) => {
      if (!entry?.enabled || !entry.file) return;
      gltfLoader.load(`${base}assets/${entry.file}`, (gltf) => {
        const model = gltf.scene;
        fitModel(model, entry.targetHeight || 4.0, entry.position || [0, 0, 0], entry.rotationY || 0);
        if (entry.interactive) {
          model.userData.interactive = entry.interactive;
          model.traverse((c) => { c.userData.interactive = entry.interactive; });
        }
        scene.add(model);
        loadedRoots.push(model);
        if (gltf.animations?.length) {
          const mixer = new THREE.AnimationMixer(model);
          gltf.animations.forEach((clip) => mixer.clipAction(clip).play());
          mixers.push(mixer);
        }
      }, undefined, () => {});
    });
  }

  init();

  return {
    loadedRoots,
    loadLocalFile,
    update(dt) {
      mixers.forEach((mixer) => mixer.update(dt));
    },
  };
}
