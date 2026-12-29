T () 
{ 
    echo "trim=start_frame=$1:end_frame=$2,setpts=PTS-STARTPTS"
}
fixb () 
{ 
    ffmpeg -v error -y -i raw.mp4 -loop 1 -framerate 25 -i $3 -loop 1 -framerate 25 -i $4 -filter_complex "[0:v]$(T $1 $2),format=gbrp,split=3[o][p][q];[p]gblur=sigma=17[p1];[q]gblur=sigma=0.4:sigmaV=22[q1];[1:v]format=gbrp[ma];[2:v]format=gbrp[mb];[o][p1][ma]maskedmerge[r];[r][q1][mb]maskedmerge,format=yuv420p" -frames:v $(($2-$1)) $E $5
}
paper () 
{ 
    ffmpeg -v error -y -i raw.mp4 -loop 1 -framerate 25 -i $1 -filter_complex "color=white:s=1080x1920:r=25[w];[w][1:v]overlay=shortest=1,format=gbrp[t];[0:v]$(T $2 $3),setpts=PTS*$4/$(($3-$2)),fps=25,tpad=stop_mode=clone:stop_duration=1,setsar=1,format=gbrp[v];[v][t]blend=all_mode=multiply,format=yuv420p" -frames:v $4 $E $5
}
E="-r 25 -c:v libx264 -crf 14 -preset veryfast -pix_fmt yuv420p -an"
