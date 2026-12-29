G=${1:-0}
z(){ echo "anullsrc=r=44100:cl=stereo:d=$1"; }
c(){ echo "atrim=$1:$2,asetpts=PTS-STARTPTS,afade=t=in:d=0.05,afade=t=out:st=$(python3 -c "print($2-$1-0.12)"):d=0.12"; }
ffmpeg -v error -y -i raw.mp4 -i music.mp3 -filter_complex "
[0:a]aformat=sample_rates=44100:channel_layouts=stereo,asplit=4[r1][r2][r3][r4];
[r1]$(c 4.15 6.90)[d1];[r2]$(c 12.15 15.95)[d2];[r3]$(c 21.72 27.32)[d3];[r4]$(c 27.75 30.00)[d4];
$(z 2.71)[z1];$(z 4.65)[z2];$(z 5.37)[z3];$(z 1.63)[z4];$(z 11)[z5];
[z1][d1][z2][d2][z3][d3][z4][d4][z5]concat=n=9:v=0:a=1,volume=0.8,asplit=3[dlg][key][only];
anoisesrc=d=0.05:c=white:a=0.5:r=44100,highpass=f=1800,afade=t=out:d=0.05,aformat=channel_layouts=stereo[k1];
anoisesrc=d=0.04:c=white:a=0.35:r=44100,highpass=f=1200,afade=t=out:d=0.04,aformat=channel_layouts=stereo[k2];
$(z 16.92)[y1];$(z 0.04)[y2];$(z 22)[y3];[y1][k1][y2][k2][y3]concat=n=5:v=0:a=1[ck];
[1:a]aformat=sample_rates=44100:channel_layouts=stereo,atrim=0:38.76,asetpts=PTS-STARTPTS,volume='if(lt(t,16),0.95,min(2.3,0.95+(t-16)*0.5))':eval=frame,afade=t=out:st=37.5:d=1.2[mu];
[mu][key]sidechaincompress=threshold=0.03:ratio=8:attack=40:release=400[bed];
[dlg][bed][ck]amix=inputs=3:normalize=0:duration=longest[mx];
[mx]acompressor=threshold=0.25:ratio=3:attack=5:release=180,alimiter=limit=0.75:level=false,loudnorm=I=-14:TP=-2.5:LRA=11,aresample=192000,alimiter=limit=0.72:level=false,aresample=44100,volume=${G}dB,aformat=channel_layouts=stereo[out]" -map "[out]" -t 38.76 mix.wav -map "[only]" -t 29.96 dlg.wav
