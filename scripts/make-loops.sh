#!/usr/bin/env bash
# Builds the short silent clips in public/media/loops from the original captures.
# Usage: scripts/make-loops.sh <folder with the .mp4 captures>
set -e; U="$1"; O=public/media/loops; mkdir -p $O
enc="-an -c:v libx264 -preset veryslow -profile:v high -pix_fmt yuv420p -color_primaries bt709 -color_trc bt709 -colorspace bt709 -movflags +faststart"
# seamless loop: the last 0.8 s fade into the first 0.8 s.  file capture start length crop width crf
loop() { local x=0.8 d=$4; ffmpeg -v error -y -ss $3 -t $d -i "$U/$2.mp4" -filter_complex "crop=$5,scale=$6:-2:flags=lanczos,fps=30,split[a][b];[a]trim=$x:$d,setpts=PTS-STARTPTS[m];[b]trim=0:$x,setpts=PTS-STARTPTS[h];[m][h]xfade=duration=$x:offset=$(python -c "print($d-2*$x)")" $enc -crf $7 $O/$1.mp4; }
# one strike, played once
once() { ffmpeg -v error -y -ss $3 -t $4 -i "$U/$2.mp4" -vf "crop=$5,scale=$6:-2:flags=lanczos,fps=30" $enc -crf $7 $O/$1.mp4; }
run() { "$@" & while [ $(jobs -rp | wc -l) -ge 4 ]; do wait -n; done; }
run loop hero-wells B4_wells_night 0.5 8 2560:1280:0:60 1280 27
run loop defcon-night A1_defcon_night 0.5 9 2560:1440:0:0 960 27
run loop cold-crater C1b_crater 0.5 9 1920:1080:420:160 1280 28
run loop cold-battle C2_snow 0.3 8 2560:1280:0:60 960 28
run loop vis-thermal F7_thermal 0.3 7.5 2057:1440:300:0 880 28
run loop vis-white F4_drone_thermal 0.3 7.5 1886:1320:400:110 880 28
run loop vis-night F3_night_nv 0.3 7.5 2057:1440:250:0 880 28
run loop vis-sar F5_sat_radar 0.3 7.5 1886:1320:400:110 880 29
run loop vis-radio F6_radio 0.3 7.5 2057:1440:400:0 880 28
run loop blizzard-eye F1_blizzard_eye 0.3 8 2560:1280:0:130 1280 29
run loop blizzard-sar F1_blizzard_sar 0.3 8 2560:1280:0:130 1280 29
run once fx-nuke E1c_nuke_night 2.4 8.1 2560:1280:0:80 1280 27
run once fx-cannon E2_cannon 1.0 7 1150:1440:650:0 720 27
run once fx-scud E3_scud 5.2 6.5 1800:1350:380:60 880 28
run once fx-moab E7_moab 0.9 6.5 1120:840:560:300 800 27
run once fx-artillery E6_artillery 1.4 6.8 2133:1200:200:160 880 28
run once fx-spectre E5_spectre 0.3 7.5 2133:1200:200:120 880 29
wait
