export const songs: string[] = ["Levitating", "Uptown Funk", "September"];

export function printMusic(): void {
  console.log("Music:");
  console.log(songs.join(", "));
}

printMusic();