const _count = 232;
function _abd() {
  return "Also I Know That";
}
// biome-ignore lint: this is definitly a string
let a = 3;

const cookAsync = (food: string): Promise<string> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (food === "") {
        reject(new Error("No food given"));
        return;
      }
      resolve(`Cooked ${food}`);
    }, 1000);
  });
};

const makeLunch = async () => {
  try {
    const rice = await cookAsync("rice");
    console.log(rice);

    const chicken = await cookAsync("chicken");
    console.log(chicken);

    //! নিছের পার্ট run করার জন্য এটা off করতে হবে কারন এটা reject হইতাসে অ্যান্ড এরর catch block এ চলে জাইতাসে।
    const nothing = await cookAsync("");
    console.log(nothing);

    // we can sent promise in one request
    const [dim, dal] = await Promise.all([cookAsync("dim"), cookAsync("dal")]);
    console.log(dim, dal);
  } catch (error) {
    console.log("Problem:", (error as Error).message);
  }
};

makeLunch();
