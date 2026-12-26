# Implementation language comparison

Date: 2026-12-25. Status: decision support. No language is selected.
The required platforms are Windows and Linux. There is no implementation or benchmark.
The assessments below are engineering judgments. They are not measured performance results.

| Candidate | Advantages for this project | Disadvantages for this project |
| --- | --- | --- |
| C++ with Qt | Direct control of numeric representation and storage. Strong fit for device adapters. Qt supplies desktop controls and drawing. | More work to prevent memory errors. Compiler differences need checks. Qt deployment adds dependencies. Review the license for each selected module. |
| Rust | Types can represent distinct Logo values and evaluation outcomes. Memory safety checks reduce a class of implementation errors. Native compilation supports an interpreter and device adapters. | Ownership rules can make shared, mutable interpreter state harder to implement. Interface framework selection needs a separate review. Boundary code to native libraries still needs care. |
| C# with Avalonia | Garbage collection simplifies the management of Logo lists and procedure objects. Types support explicit value models. Avalonia supplies a desktop interface for Windows and Linux. | The .NET runtime or a bundled runtime is required. Garbage collection can cause pauses. Native device libraries and interface behavior need checks on each platform. |
| TypeScript with a browser interface | One language can cover the interpreter, editor, and turtle display. Browser drawing supports an interactive interface. Browser delivery can avoid a desktop installer. | JavaScript number behavior must not define historical Logo arithmetic. Long execution can block the interface unless execution is separated. Physical device access and local file access need a separate solution. Desktop packaging can add substantial runtime dependencies. |
| Python | A concise implementation can make the interpreter easy to inspect. Garbage collection simplifies object lifetime. It is useful for source analysis and acceptance tools. | Per-operation execution overhead can limit large interpreter workloads. GUI selection and application packaging need extra work. Python integer and division behavior must not define historical Logo arithmetic. |

## Platform evidence

Qt lists supported Windows and Linux configurations in its [platform documentation](https://doc.qt.io/qt-6/supported-platforms.html).
Its [license documentation](https://doc.qt.io/qt-6/licensing.html) explains the available license categories.
This comparison does not select a Qt version or module set.

Rust lists Windows and Linux targets and their support tiers in the [rustc platform guide](https://doc.rust-lang.org/rustc/platform-support.html).
Compiler target support does not prove support for a selected GUI or device library.

Avalonia lists Windows and Linux support in its [platform guide](https://docs.avaloniaui.net/docs/supported-platforms).
Select exact operating system versions and native dependencies before approval.

The [Python overview](https://www.python.org/about/) identifies desktop interfaces and education as supported application areas.
The packaging and platform support of a specific Python GUI are not verified here.
The Electron documentation could not be opened during this review. No Electron version is recommended.

## Conditional recommendation

For a desktop application, compare C# with Avalonia and C++ with Qt first.
C# can reduce storage management work. C++ is useful when direct device control and existing C++ experience have high value.
Rust is a strong candidate when memory safety and native execution have priority, and the team accepts additional interface selection work.
TypeScript is a strong candidate when browser delivery has priority. Browser deployment is not yet a supplied requirement.
Python is useful when implementation simplicity has priority and measured workloads meet the required response times.

No candidate automatically reproduces the 1974 numeric, scope, or device rules.
Each candidate needs an explicit Logo value model and independent acceptance cases.
The interface must remain responsive during long or infinite Logo execution.
A shared codebase does not establish platform compatibility. Check builds and execution on Windows and Linux.

Before selection, resolve the historical semantics and choose supported platforms, deployment form, device scope, and resource limits.
Then compare only the remaining candidates against those decisions.
Do not implement a prototype until implementation work is authorized.
