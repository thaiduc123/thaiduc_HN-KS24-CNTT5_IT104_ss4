function handleUnion(value: string | number): void {
  if (typeof value === "string") {
    console.log(`${value.length} ky tu`);
  } else if (typeof value === "number") {
    if (value % 2 === 0) {
      console.log("So chan");
    } else {
      console.log("So le");
    }
  }
}
handleUnion(10);
handleUnion(15);
