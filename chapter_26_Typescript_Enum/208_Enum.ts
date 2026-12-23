enum Severity {
    LOW,
    MEDIUM,
    HIGH,
    CRITICAL
}

console.log(Severity.CRITICAL) //3

enum Environment {
    Dev = "https://dev.api.com",
    Staging = "https://staging.api.com",
    QA = "https://qa.api.com",
    Prod = "https://prod.api.com"
}

console.log(Environment.QA)

enum Severity {
    Low = "Low Severity you can proceed",
    Medium = "Medium Severity",
    High = "High Severity",
    Critical = "Critical Severity"
}

console.log(Severity.Critical) //Critical Severity