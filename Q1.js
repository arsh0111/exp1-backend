// Q1: Exporting an object from a module using exports Object.

const myObject = {
    name: "arshhh",
    gender: "male",
    adres: "dun"
};

module.exports = myObject;

// Direct test
if (require.main === module) {
    console.log("Exported Object:", myObject);
}
