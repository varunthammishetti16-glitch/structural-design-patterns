/**
 * 1. SINGLETON PATTERN
 * Ensures only one centralized NotificationConfig / Engine instance exists.
 */
class AlertEngineSingleton {
  constructor() {
    if (AlertEngineSingleton.instance) {
      return AlertEngineSingleton.instance;
    }
    this.observers = [];
    this.history = [];
    this.instanceId = `ENGINE-${Math.floor(1000 + Math.random() * 9000)}`;
    AlertEngineSingleton.instance = this;
  }

  // Observer Pattern: Subscribe
  subscribe(observer) {
    if (!this.observers.includes(observer)) {
      this.observers.push(observer);
    }
  }

  // Observer Pattern: Unsubscribe
  unsubscribe(observer) {
    this.observers = this.observers.filter((obs) => obs !== observer);
  }

  // Observer Pattern: Notify all active subscribers
  notify(notification) {
    this.history.unshift(notification);
    this.observers.forEach((observer) => observer.update(notification));
  }
}

/**
 * 2. FACTORY PATTERN
 * Creates specialized notification payloads without exposing instantiation logic.
 */
class NotificationFactory {
  static create(type, message) {
    const timestamp = new Date().toLocaleTimeString();
    switch (type) {
      case "email":
        return {
          channel: "Email Service",
          badge: "EMAIL",
          priority: "Normal",
          message,
          timestamp
        };
      case "sms":
        return {
          channel: "SMS Gateway",
          badge: "SMS",
          priority: "High",
          message,
          timestamp
        };
      case "push":
        return {
          channel: "Push Alert",
          badge: "PUSH",
          priority: "Instant",
          message,
          timestamp
        };
      default:
        throw new Error(`Unsupported notification type: ${type}`);
    }
  }
}

/**
 * 3. OBSERVER PATTERN (Concrete Subscribers)
 */
class DashboardSubscriber {
  constructor(name, logCallback) {
    this.name = name;
    this.logCallback = logCallback;
  }

  update(notification) {
    this.logCallback(
      `[${notification.timestamp}] ${this.name} received [${notification.badge}] (${notification.channel}): "${notification.message}"`
    );
  }
}

// --- UI Wiring ---
const engineA = new AlertEngineSingleton();
const engineB = new AlertEngineSingleton(); // Returns identical instance

document.getElementById("singleton-status").textContent =
  `Singleton Verified: engineA === engineB (${engineA === engineB}) | Instance ID: ${engineA.instanceId}`;

const logList = document.getElementById("observer-logs");
const appendLog = (text) => {
  const li = document.createElement("li");
  li.textContent = text;
  logList.prepend(li);
};

const subscribers = {
  admin: new DashboardSubscriber("Admin Console", appendLog),
  audit: new DashboardSubscriber("Audit Logger", appendLog),
  mobile: new DashboardSubscriber("Mobile Client", appendLog)
};

// Subscribe all by default
Object.values(subscribers).forEach((sub) => engineA.subscribe(sub));

// Toggle observers dynamically
document.querySelectorAll(".sub-toggle").forEach((checkbox) => {
  checkbox.addEventListener("change", (e) => {
    const sub = subscribers[e.target.value];
    if (e.target.checked) {
      engineA.subscribe(sub);
      appendLog(`System: ${sub.name} subscribed.`);
    } else {
      engineA.unsubscribe(sub);
      appendLog(`System: ${sub.name} unsubscribed.`);
    }
  });
});

// Dispatch via Factory + Singleton + Observer
document.getElementById("dispatch-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const type = document.getElementById("notif-type").value;
  const msg = document.getElementById("notif-msg").value.trim();
  if (!msg) return;

  const notification = NotificationFactory.create(type, msg);
  engineA.notify(notification);
  document.getElementById("notif-msg").value = "";
});