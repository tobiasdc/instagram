import sys, numpy as np, cv2
import mediapipe as mp
from mediapipe.tasks import python as mpp
from mediapipe.tasks.python import vision

def seg_mask(img_bgr):
    base = mpp.BaseOptions(model_asset_path='selfie_segmenter.tflite')
    opts = vision.ImageSegmenterOptions(base_options=base, output_confidence_masks=True, output_category_mask=False)
    with vision.ImageSegmenter.create_from_options(opts) as seg:
        rgb = cv2.cvtColor(img_bgr, cv2.COLOR_BGR2RGB)
        res = seg.segment(mp.Image(image_format=mp.ImageFormat.SRGB, data=rgb))
        m = res.confidence_masks[0].numpy_view()
        return m.astype(np.float32)

def cut(path, out):
    img = cv2.imread(path)
    h, w = img.shape[:2]
    m = seg_mask(img)
    if m.shape != (h, w):
        m = cv2.resize(m, (w, h), interpolation=cv2.INTER_CUBIC)
    # selfie_segmenter confidence: person probability
    if m.mean() > 0.5: pass
    # grabcut refine
    gc = np.full((h, w), cv2.GC_PR_BGD, np.uint8)
    gc[m > 0.35] = cv2.GC_PR_FGD
    gc[m > 0.85] = cv2.GC_FGD
    gc[m < 0.05] = cv2.GC_BGD
    # downscale for speed
    s = 0.5
    sm = cv2.resize(img, None, fx=s, fy=s, interpolation=cv2.INTER_AREA)
    sg = cv2.resize(gc, (sm.shape[1], sm.shape[0]), interpolation=cv2.INTER_NEAREST)
    bgd = np.zeros((1, 65), np.float64); fgd = np.zeros((1, 65), np.float64)
    cv2.grabCut(sm, sg, None, bgd, fgd, 4, cv2.GC_INIT_WITH_MASK)
    fg = np.where((sg == cv2.GC_FGD) | (sg == cv2.GC_PR_FGD), 255, 0).astype(np.uint8)
    fg = cv2.resize(fg, (w, h), interpolation=cv2.INTER_LINEAR)
    # keep the biggest component, close small holes, soften edge
    n, lab, stats, _ = cv2.connectedComponentsWithStats((fg > 127).astype(np.uint8))
    if n > 1:
        k = 1 + np.argmax(stats[1:, cv2.CC_STAT_AREA]); fg = np.where(lab == k, 255, 0).astype(np.uint8)
    fg = cv2.morphologyEx(fg, cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8))
    fg = cv2.erode(fg, np.ones((3, 3), np.uint8))
    a = cv2.GaussianBlur(fg, (0, 0), 1.6)
    rgba = cv2.cvtColor(img, cv2.COLOR_BGR2BGRA); rgba[:, :, 3] = a
    cv2.imwrite(out, rgba)

if __name__ == '__main__':
    cut(sys.argv[1], sys.argv[2])
