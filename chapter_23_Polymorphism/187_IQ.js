class TestCase {
    execute() {
        console.log("running generic test")
    }
}

class UnitTest extends TestCase {
    execute() {
        console.log("Running UNIT test — checking one function");
    }
}

class APITest extends TestCase {
    execute() {
        console.log("Running API test — sending HTTP request");
    }
}
class E2ETest extends TestCase {
    execute() {
        console.log("Running E2E test — opening browser");
    }
}

const tests_arr=[new UnitTest(),new APITest(),new E2ETest()]
tests_arr.forEach((test)=>{
    test.execute();
})

