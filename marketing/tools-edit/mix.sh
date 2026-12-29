G=${1:-0}
z(){ echo "anullsrc=r=44100:cl=stereo:d=$1"; }
c(){ echo "atrim=$1:$2,asetpts=PTS-STARTPTS,afade=t=in:d=0.05,afade=t=out:st=$(python3 -c "print($2-$1-0.12)"):d=0.12"; }
ffmpeg -v error -y -i raw.mp4 -i music.mp3 -filter_complex "
[0:a]aformat=sample_rates=44100:channel_layouts=stereo,asplit=4[r1][r2][r3][r4];
[r1]$(c 3.85 6.50)[d1];[r2]$(c 7.35 11.30)[d2];[r3]$(c 14.95 19.85)[d3];[r4]$(c 20.15 23.05)[d4];
$(z 2.73)[z1];$(z 5.09)[z2];$(z 4.77)[z3];$(z 0.14)[z4];$(z 11)[z5];
[z1][d1][z2][d2][z3][d3][z4][d4][z5]concat=n=9:v=0:a=1,volume=0.8,asplit=3[dlg][key][only];
anoisesrc=d=0.05:c=white:a=0.5:r=44100,highpass=f=1800,afade=t=out:d=0.05,aformat=channel_layouts=stereo[k1];
anoisesrc=d=0.04:c=white:a=0.35:r=44100,highpass=f=1200,afade=t=out:d=0.04,aformat=channel_layouts=stereo[k2];
$(z 16.76)[y1];$(z 0.04)[y2];$(z 22)[y3];[y1][k1][y2][k2][y3]concat=n=5:v=0:a=1[ck];
[1:a]aformat=sample_rates=44100:channel_layouts=stereo,atrim=0:37.36,asetpts=PTS-STARTPTS,volume='if(lt(t,16),0.48,min(0.8,0.48+(t-16)*0.25))':eval=frame,afade=t=out:st=36.1:d=1.2[mu];
[mu][key]sidechaincompress=threshold=0.03:ratio=8:attack=40:release=400[bed];
[dlg][bed][ck]amix=inputs=3:normalize=0:duration=longest[mx];
[mx]acompressor=threshold=0.25:ratio=3:attack=5:release=180,alimiter=limit=0.75:level=false,loudnorm=I=-14:TP=-2.5:LRA=11,aresample=192000,alimiter=limit=0.72:level=false,aresample=44100,volume=${G}dB,aformat=channel_layouts=stereo[out]" -map "[out]" -t 37.36 mix.wav -map "[only]" -t 28.56 dlg.wav
