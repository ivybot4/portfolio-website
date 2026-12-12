---
stack: C++17, CMake, Docker, GoogleTest
---

This project is a task scheduler in C++17. You put tasks and their dependencies in a task graph. The graph calculates a correct execution order and finds dependency cycles. A thread pool and an executor then run independent tasks at the same time. A task starts only after all its dependencies succeed. If a dependency fails, the executor skips the tasks that use it.

The code has two modules. The core module holds the task graph. The runtime module holds a thread-safe queue, the thread pool, and the executor. CMake builds the project, and Docker supplies the build environment. GoogleTest tests examine each part of the scheduler.
