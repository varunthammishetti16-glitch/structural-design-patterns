# Structural & Behavioral Design Patterns Demo

An interactive Alert & Notification Engine demonstrating **Singleton**, **Factory**, and **Observer** patterns in JavaScript (TEN Software Engineering Domain — Day 1, Task 2).

## Live Demo
https://varunthammishetti16-glitch.github.io/structural-design-patterns/

## Patterns Implemented
- **Singleton (`AlertEngineSingleton`):** Guarantees a single shared notification bus instance across the application.
- **Factory (`NotificationFactory`):** Encapsulates creation of `Email`, `SMS`, and `Push` notification objects.
- **Observer (`DashboardSubscriber`):** Allows subscribers (Admin Console, Audit Logger, Mobile Client) to dynamically subscribe/unsubscribe and react to dispatched notifications in real time.