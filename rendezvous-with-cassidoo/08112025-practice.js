/* Given an array of audio file durations, write a function to group the files into playlists 
such that each playlist's total duration does not exceed a given limit maxDuration. 
Return an array of playlists, where each playlist is an array of file durations. 
Try to minimize the number of playlists. */
let files = [120, 90, 60, 150, 80];

function groupAudioFiles(files, maxDuration) {
  files = files.sort((a, b) => b - a);
  let res = [];
  let l = 0;
  let r = files.length - 1;

  while(l <= r){
    let currPlaylist = [files[l]];
    let remainingDuration = maxDuration - files[l];
    l++;

    // console.log(files[l])
    while(l <= r && files[r] <= remainingDuration){
      currPlaylist.push(files[r]);
      remainingDuration -= files[r];
      r--;
    }
    res.push(currPlaylist);
  }
  return res;
}


console.log(groupAudioFiles(files, 200));
console.log(groupAudioFiles(files, 160));
