import json, numpy as np, cv2
from PIL import Image
CREAM=(0xF6,0xEC,0xDB)
out={}
for name,src in {'open':'04','hand':'02','pose':'44','calm':'48'}.items():
    im=cv2.imread(f'frames/cut_{src}.png',cv2.IMREAD_UNCHANGED)  # BGRA
    a=im[:,:,3]
    ys=np.where(a.max(axis=1)>200)[0]; y0=int(ys[0])
    # head metrics: row band 120..300 below hair top
    band=a[y0+160:y0+300,:]>200
    xs=np.where(band.any(axis=0))[0]
    head_cx=float(xs.mean()); head_w=float(xs[-1]-xs[0])
    r=14
    k=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*r+1,2*r+1))
    ad=cv2.dilate(a,k); ad=cv2.GaussianBlur(ad,(0,0),1.2)
    pad=r
    h,w=a.shape
    crop_top=max(0,y0-pad)
    rgb=im[:,:,:3]
    # rim layer
    rim=np.zeros((h,w,4),np.uint8); rim[:,:,0]=CREAM[2]; rim[:,:,1]=CREAM[1]; rim[:,:,2]=CREAM[0]; rim[:,:,3]=ad
    fg=im.copy()
    # composite fg over rim
    af=fg[:,:,3:4].astype(np.float32)/255; ar=rim[:,:,3:4].astype(np.float32)/255
    oa=af+ar*(1-af)
    oc=(fg[:,:,:3]*af+rim[:,:,:3]*ar*(1-af))/np.maximum(oa,1e-6)
    res=np.dstack([oc,oa*255]).astype(np.uint8)
    for tag,arr in (('rim',res),('plain',im)):
        c=arr[crop_top:,:,:]
        cv2.imwrite(f'assets/tobias-{name}-{tag}.png',c)
    out[name]={'top':crop_top,'hairTop':y0-crop_top,'headCx':head_cx,'headW':head_w,'w':w,'h':h-crop_top}
    print(name,out[name])
json.dump(out,open('assets/tobias.json','w'),indent=1)
