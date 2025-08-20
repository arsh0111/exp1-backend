// Q2: Exporting nested objects and function from Module using exports Object.

const myModule = {
    details: {
        name: "arshhh",
        project: "backend"
    },
    greet: function() {
        return "Hello from nested object function!";
    }
};

module.exports = myModule;

// Direct test
if (require.main === module) {
    console.log("Details:", myModule.details);
    console.log("Greet:", myModule.greet());
}
