import sys,random,glob
from PIL import Image,ImageDraw,ImageFilter
from multiprocessing import Pool
def red(im,box,kg=0.42):
    c=im.crop(box).convert('RGB'); w,h=c.size; p=c.load(); xs=[];ys=[]
    for y in range(h):
        for x in range(w):
            r,g,b=p[x,y]
            if r>85 and g<kg*r and b<0.75*r: xs.append(x);ys.append(y)
    if len(xs)<4: return None
    xs.sort();ys.sort(); return box[0]+xs[len(xs)//2], box[1]+ys[len(ys)//2]
def disc(R,soft):
    S=4;n=int(R*2.6)*S; d=Image.new('RGBA',(n,n),(0,0,0,0)); g=ImageDraw.Draw(d); c=n/2
    g.ellipse([c-R*S*1.06,c-R*S*0.98,c+R*S*1.06,c+R*S*1.14],fill=(5,8,16,150))
    for i in range(40):
        t=i/39; r=R*S*(1-t*0.98); col=(int(150+75*t),int(108+68*t),int(42+48*t))
        o=-R*S*0.22*t; g.ellipse([c+o-r,c+o-r,c+o+r,c+o+r],fill=col+(255,))
    g.ellipse([c-R*S*.78,c-R*S*.78,c+R*S*.78,c+R*S*.78],outline=(128,90,34,200),width=int(R*S*.05)+1)
    d=d.resize((n//S,n//S),Image.LANCZOS)
    return d.filter(ImageFilter.GaussianBlur(soft)) if soft else d
def fix(a):
    f,pos,s,soft=a; im=Image.open(f).convert('RGB'); cx,cy=pos
    x0,x1=int(cx-84*s),int(cx+88*s); y0,y1=int(cy-74*s),int(cy+41*s)
    p=im.load(); k=max(3,int(8*s)); L=[];Rr=[]
    for y in range(y0,y1):
        L.append([sum(p[x0-j,y][c] for j in range(k))/k for c in range(3)]); Rr.append([sum(p[x1+j,y][c] for j in range(k))/k for c in range(3)])
    def sm(A,n=int(9*s)+2): return [[sum(A[min(max(i+d,0),len(A)-1)][c] for d in range(-n,n+1))/(2*n+1) for c in range(3)] for i in range(len(A))]
    L,Rr=sm(L),sm(Rr); random.seed(f)
    patch=Image.new('RGB',(x1-x0,y1-y0)); q=patch.load()
    for y in range(y1-y0):
        for x in range(x1-x0):
            t=x/(x1-x0); n=random.gauss(0,3.0*min(1,s)); q[x,y]=tuple(int(max(0,min(255,L[y][c]*(1-t)+Rr[y][c]*t+n))) for c in range(3))
    patch=patch.filter(ImageFilter.GaussianBlur(0.7))
    m=Image.new('L',patch.size,0); e=5*s; ImageDraw.Draw(m).rounded_rectangle([e,e,patch.size[0]-e,patch.size[1]-e],radius=16*s,fill=255); m=m.filter(ImageFilter.GaussianBlur(3.2*s))
    im.paste(patch,(x0,y0),m); d=disc(31*s,soft); im.paste(d,(int(cx-d.size[0]/2),int(cy-18*s-d.size[1]/2)),d); im.save(f)
def run(dr,box,s,soft,kg=0.42):
    fs=sorted(glob.glob(dr+'/*.png'))
    with Pool(4) as P:
        pos=P.starmap(red,[(Image.open(f),box,kg) for f in fs]); print(dr,sum(p is None for p in pos),pos[::9])
        last=next(p for p in pos if p); pos=[(last:=p) if p else last for p in pos]
        sm=[tuple(sum(pos[min(max(i+d,0),len(pos)-1)][c] for d in(-1,0,1))/3 for c in(0,1)) for i in range(len(pos))]
        P.map(fix,[(f,p,s,soft) for f,p in zip(fs,sm)])
if __name__=='__main__':
    run('fb',(985,925,1065,1000),0.46,1.2,0.62)
