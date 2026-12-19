import sys, numpy as np
from PIL import Image
from scipy import ndimage as nd
src = sys.argv[1]
rgba = np.asarray(Image.open(src).convert('RGBA')).astype(float)
im = rgba[..., :3]; A = rgba[..., 3]
r, g, b = im[..., 0], im[..., 1], im[..., 2]
lum = 0.2126*r + 0.7152*g + 0.0722*b
H, W = lum.shape
yy, xx = np.mgrid[0:H, 0:W]
# background: bluish-grey wall, green plant, warm window light, outside circle
wall = (b - r > 7) & (lum < 125) & (np.abs(r-g) < 25)
plant = (g > r + 8) & (g > b + 20)
outside = A < 128
bg = wall | plant | outside
person = ~bg
person = nd.binary_opening(person, iterations=2)
lab, n = nd.label(person)
seed = lab[int(H*0.33), int(W*0.5)]  # face
person = lab == seed
person = nd.binary_closing(person, iterations=6)
person = nd.binary_fill_holes(person)
# rough hand-drawn outline of head + shoulders (640px photo coords) keeps the window light and plant out
from PIL import ImageDraw
poly = Image.new('L', (W, H), 0)
pts = [(300,30),(360,35),(405,70),(420,130),(418,190),(412,240),(385,280),(378,296),(420,318),(470,350),(520,378),(552,418),(570,480),(590,560),(600,640),(40,640),(70,560),(78,500),(85,450),(100,412),(130,385),(180,355),(240,300),(258,285),(222,240),(212,190),(215,120),(240,60)]
ImageDraw.Draw(poly).polygon([(x*W/640,y*H/640) for x,y in pts], fill=255)
person &= np.asarray(poly) > 0
lab, n = nd.label(person); person = lab == lab[int(H*0.33), int(W*0.5)]
person = nd.binary_erosion(person, iterations=1)
# drop the warm window patch: keep only columns near the body for the upper half
soft = nd.gaussian_filter(person.astype(float), 2.5)
Image.fromarray((soft*255).astype(np.uint8)).save(sys.argv[2])
vis = im.copy(); vis[soft < 0.5] = [255, 0, 255]
Image.fromarray(vis.astype(np.uint8)).resize((320,320)).save(sys.argv[3])
