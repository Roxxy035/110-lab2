export const snacks: string[] = ["chips", "cookies", "granola"];

export function printSnacks(): void {
  console.log("Snacks:");
  console.log(snacks.join(", "));
}

printSnacks();