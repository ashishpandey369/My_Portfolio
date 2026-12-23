const PROTOCOL_SPECS = {
  i2c: {
    category: "Synchronous Two-Wire Bus",
    title: "I2C (Inter-Integrated Circuit)",
    intro:
      "Used across ESP32 displays and thermal sensor arrays with explicit SDA/SCL bus pin mapping and address management.",
    projects: [
      {
        name: "UAV Energy Harvesting",
        visibility: "Public",
        repoUrl: "https://github.com/ashishpandey369/UAV_Energy_harvesting",
        summary:
          "Drives a 128x64 OLED status display over I2C to show live harvested voltage, cell pack taps, and charging stability.",
        details: [
          "Initialized Wire.begin(21, 22) (SDA=GPIO 21, SCL=GPIO 22) on ESP32 DevKit.",
          "Configured Adafruit_SSD1306 at I2C address 0x3C alongside live ADC telemetry and Wi-Fi AP monitoring.",
        ],
      },
      {
        name: "IR Universal Remote",
        visibility: "Public",
        repoUrl: "https://github.com/ashishpandey369/IR-Universal-Remote",
        summary:
          "Interfaces a 16x2 character LCD over I2C for local IR capture/blast feedback.",
        details: [
          "Configured LiquidCrystal_I2C at address 0x27 (16 columns x 2 rows) using Wire.h.",
          "Displays real-time learn mode prompts, saved slot counts, and button confirmation states.",
        ],
      },
      {
        name: "ESP32 Thermal Imaging",
        visibility: "Public",
        repoUrl: "https://github.com/ashishpandey369/ESP32_Thermal_Imaging",
        summary:
          "Reads 32x24 infrared pixel frames from an MLX90640 thermal array over I2C.",
        details: [
          "Streams high-rate thermal matrix frames over I2C from MLX90640 to ESP32 for live heat-map rendering.",
        ],
      },
    ],
  },
  spi: {
    category: "High-Speed Four-Wire Bus",
    title: "SPI (Serial Peripheral Interface)",
    intro:
      "Dedicated SPI buses with independent chip-select lines for sub-GHz radios, TFT displays, and SD card storage.",
    projects: [
      {
        name: "Pocket Node & All-in-One Testing",
        visibility: "Public",
        repoUrl: "https://github.com/ashishpandey369/all_in_one_testing",
        summary:
          "Runs an isolated HSPI bus for the SX1278 LoRa module alongside SPI TFT display and microSD storage on ESP32-S3.",
        details: [
          "Created a dedicated SPIClass spiLora(HSPI) instance wired to RadioLib SX1278 (CS, DIO0, RST, DIO1).",
          "Simultaneously drives ILI9341 / ST7735 / ST7789 TFT displays (SCK, MOSI, MISO, CS, DC, RST) and SD.h storage.",
        ],
      },
    ],
  },
  i2s: {
    category: "Digital Audio Bus",
    title: "I2S (Inter-IC Sound)",
    intro:
      "Full-duplex digital audio capture and playback connecting MEMS microphones and Class-D DAC amplifiers.",
    projects: [
      {
        name: "Pocket Node & All-in-One Testing",
        visibility: "Public",
        repoUrl: "https://github.com/ashishpandey369/all_in_one_testing",
        summary:
          "Captures 32-bit digital microphone audio from an INMP441 and plays back decoded voice on a MAX98357A speaker amp.",
        details: [
          "Configured full-duplex I2S0 (ESP_I2S / driver/i2s_std.h) with BCLK, WS/LRC, and SD (RX on GPIO 5, TX on GPIO 47).",
          "Applied a software DC-blocker + AGC gain stage on 32-bit frames, feeding ESP-SR voice commands and 8 kHz PCM -> IMA-ADPCM LoRa audio.",
          "Buffered incoming playback frames in a 65,536-sample PSRAM ring buffer with FreeRTOS task synchronization.",
        ],
      },
    ],
  },
  uart: {
    category: "Asynchronous Serial & GNSS",
    title: "UART, NMEA & USB-CDC",
    intro:
      "Hardware serial parsing for GPS modules, high-speed telemetry, and native ESP32-S3 USB-CDC diagnostics.",
    projects: [
      {
        name: "Women Safety Node (ESP32)",
        visibility: "Private",
        repoUrl: null,
        summary:
          "Parses live NEO-6M GNSS NMEA sentences over UART to track latitude, longitude, satellite count, and UTC timestamps.",
        details: [
          "Used TinyGPSPlus over hardware UART alongside 921600 bps serial upload and 115200 bps diagnostics.",
          "Falls back to NVS-persisted last known GPS coordinates if satellite fix is temporarily lost.",
        ],
      },
      {
        name: "All-in-One Component Testing",
        visibility: "Public",
        repoUrl: "https://github.com/ashishpandey369/all_in_one_testing",
        summary:
          "Uses ESP32-S3 native USB-CDC (ARDUINO_USB_CDC_ON_BOOT=1) at 115200 bps for live bench diagnostics.",
        details: [
          "Logs real-time PSRAM status, eFuse MAC node ID, LoRa RSSI/SNR, and INMP441 mic peak levels over USB-CDC.",
        ],
      },
    ],
  },
  ir: {
    category: "Optical Consumer Control",
    title: "Infrared (IR) Carrier Protocols",
    intro:
      "Multi-vendor infrared frame capture, decoding, and modulated re-transmission with hardware debouncing.",
    projects: [
      {
        name: "IR Universal Remote",
        visibility: "Public",
        repoUrl: "https://github.com/ashishpandey369/IR-Universal-Remote",
        summary:
          "Learns consumer remote signals on GPIO 32 and blasts stored frames via IR LED on GPIO 23.",
        details: [
          "Built with IRremoteESP8266 (IRrecv on GPIO 32, IRsend on GPIO 23).",
          "Added 30 ms switch debounce, 2000 ms learn/clear long-press detection, and a 600 ms double-confirm blast window.",
          "Persists up to 15 captured IR commands in EEPROM with magic-byte validation (0x42).",
        ],
      },
    ],
  },
  lora: {
    category: "Sub-GHz Long-Range RF",
    title: "LoRa & Off-Grid Mesh Networking",
    intro:
      "Long-range sub-GHz telemetry and push-to-talk compressed voice links for infrastructure-free communication.",
    projects: [
      {
        name: "Pocket Node",
        visibility: "Private",
        repoUrl: null,
        summary:
          "Portable power-bank and off-grid communicator combining LoRa mesh, Wi-Fi, and emergency messaging.",
        details: [
          "Designed for disaster and rural zones lacking cellular coverage, combining battery backup with LoRa mesh relays.",
        ],
      },
      {
        name: "All-in-One Component Testing",
        visibility: "Public",
        repoUrl: "https://github.com/ashishpandey369/all_in_one_testing",
        summary:
          "Implements SX1278 LoRa packet heartbeats, peer RSSI/SNR tracking, and IMA-ADPCM voice walkie-talkie streaming.",
        details: [
          "Derives unique NODE-xxxx identities automatically from the ESP32 silicon eFuse MAC.",
          "Tracks up to 8 online peers (16 s timeout), CRC error counts, and PTT voice chunks with RX jitter buffering.",
        ],
      },
    ],
  },
  ble: {
    category: "2.4 GHz Short-Range",
    title: "BLE (Bluetooth Low Energy) & GATT",
    intro:
      "Custom GATT services with command/notify characteristics linking Android apps to ESP32 hardware.",
    projects: [
      {
        name: "IR Universal Remote",
        visibility: "Public",
        repoUrl: "https://github.com/ashishpandey369/IR-Universal-Remote",
        summary:
          "Exposes a custom BLE GATT server ('ESP32-IR-Remote') controlled from a companion Kotlin Android app.",
        details: [
          "Defined custom service UUID (4fafc201-...) with command (beb5483e-...a8) and notify (beb5483e-...a9) characteristics.",
          "Guards shared state between BLE callback threads and main firmware loop using portMUX_TYPE critical sections.",
          "Checks subscribed client count before pushing live captured IR code updates over GATT notifications.",
        ],
      },
    ],
  },
  wifi: {
    category: "Local & Provisioning Networks",
    title: "Wi-Fi AP/STA, Captive Portal, mDNS & NTP",
    intro:
      "Zero-config browser onboarding via SoftAP captive portals, local mDNS naming, and NTP clock synchronization.",
    projects: [
      {
        name: "UAV Energy Harvesting",
        visibility: "Public",
        repoUrl: "https://github.com/ashishpandey369/UAV_Energy_harvesting",
        summary:
          "Hosts a standalone SoftAP ('UAV-Energy-Monitor' at 192.168.4.1) with captive DNS redirect for phone telemetry.",
        details: [
          "Runs DNSServer on port 53 and WebServer on port 80 so phones automatically open the live battery dashboard.",
        ],
      },
      {
        name: "Women Safety Node",
        visibility: "Private",
        repoUrl: null,
        summary:
          "Combines Wi-Fi STA auto-reconnect, fallback SoftAP captive portal, ESPmDNS discovery, and NTP time sync.",
        details: [
          "Stores Wi-Fi credentials in ESP32 NVS (Preferences) and updates system clock from both NTP and GPS.",
        ],
      },
      {
        name: "ESP8266 Alarm Clock",
        visibility: "Public",
        repoUrl: "https://github.com/ashishpandey369/ESP8266_Alarm_Clock",
        summary:
          "Synchronizes accurate wall-clock time over Wi-Fi NTP for a battery-backed TM1637 alarm clock.",
        details: [
          "Connects ESP8266 ESP-12F over Wi-Fi to pull NTP time and drive a 4-digit TM1637 display with buzzer controls.",
        ],
      },
    ],
  },
  websockets: {
    category: "Bidirectional Telemetry",
    title: "WebSockets, HTTP/HTTPS & JSON",
    intro:
      "Real-time full-duplex socket telemetry, structured JSON APIs, and TLS cloud reporting from microcontrollers.",
    projects: [
      {
        name: "Women Safety Node",
        visibility: "Private",
        repoUrl: null,
        summary:
          "Streams live pulse BPM, GPS coordinates, and SOS alerts over WebSockets alongside HTTPS cloud webhook alerts.",
        details: [
          "Runs WebSocketsServer + WebServer + ArduinoJson v7 for instant browser dashboard updates.",
          "Uses WiFiClientSecure and HTTPClient to dispatch SOS alerts with coordinates when triggered.",
        ],
      },
      {
        name: "All-in-One Component Testing",
        visibility: "Public",
        repoUrl: "https://github.com/ashishpandey369/all_in_one_testing",
        summary:
          "Streams received LoRa audio and peer status over a local Wi-Fi WebSocket server to connected browsers.",
        details: [
          "Allows any phone or laptop on the local Wi-Fi network to listen to live LoRa RX audio in real time.",
        ],
      },
      {
        name: "ESP32 Thermal Imaging",
        visibility: "Public",
        repoUrl: "https://github.com/ashishpandey369/ESP32_Thermal_Imaging",
        summary:
          "Streams MLX90640 temperature matrices over Wi-Fi/USB to a Python visualization interface.",
        details: [
          "Delivers live thermal frames and min/max/center spot temperatures for remote monitoring.",
        ],
      },
    ],
  },
  fpga: {
    category: "Programmable Logic",
    title: "Spartan-6 LX FPGA & Xilinx PlanAhead",
    intro:
      "Hands-on FPGA development from RTL synthesis and pin planning to UCF constraints and bitstream implementation.",
    projects: [
      {
        name: "Spartan-6 LX Lab & Digital Logic Workflows",
        visibility: "Academic / Lab",
        repoUrl: null,
        summary:
          "Implemented digital hardware designs on Xilinx Spartan-6 LX FPGA boards using Xilinx PlanAhead.",
        details: [
          "Performed RTL synthesis, I/O pin assignment, UCF constraint configuration, place-and-route implementation, and bitstream generation.",
        ],
      },
    ],
  },
  adc: {
    category: "Mixed-Signal & Sensors",
    title: "ADC Conditioning & Calibration",
    intro:
      "Precision analog front-end scaling, ESP32 ADC1 noise-floor rejection, load-cell instrumentation, and biometric sensing.",
    projects: [
      {
        name: "UAV Energy Harvesting",
        visibility: "Public",
        repoUrl: "https://github.com/ashishpandey369/UAV_Energy_harvesting",
        summary:
          "Measures 3S Li-ion cell taps (4.2V/8.4V/12.6V) and harvesting input using scaled resistor dividers and hysteresis filtering.",
        details: [
          "Configured 4 ADC1 channels (GPIO 33, 34, 35, 36) at ADC_11db attenuation with 12k/12k, 50k/12k, and 100k/12k dividers.",
          "Rejected ESP32 ADC1 ~142 mV zero-offset noise using a 165 mV / 45-count floor plus 1.5 s dwell hysteresis (0.85 V on / 0.55 V off).",
        ],
      },
      {
        name: "Tensile Tester (ESP32) — Design Roots",
        visibility: "Public",
        repoUrl: "https://github.com/ashishpandey369/tesile-tester-usingesp32",
        summary:
          "Industrial material testing build developed with Design Roots (Bengaluru) for measuring tensile force.",
        details: [
          "Calibrated force/load-cell acquisition on ESP32 for repeatable tensile strength evaluation.",
        ],
      },
      {
        name: "Women Safety Node",
        visibility: "Private",
        repoUrl: null,
        summary:
          "Acquires live pulse-sensor waveforms via ESP32 ADC with adaptive DC/fast-moving-average peak detection.",
        details: [
          "Computes inter-beat intervals (IBI circular buffer) and BPM while detecting abnormal heart-rate spikes.",
        ],
      },
    ],
  },
  power: {
    category: "Power & Electromagnetics",
    title: "Energy Harvesting & Power Management",
    intro:
      "Electromagnetic energy capture from AC transmission lines, multi-cell monitoring, and hardware power latching.",
    projects: [
      {
        name: "UAV Energy Harvesting",
        visibility: "Public",
        repoUrl: "https://github.com/ashishpandey369/UAV_Energy_harvesting",
        summary:
          "Harvests energy from high-voltage AC transmission line magnetic fields using a mutual-induction pickup coil.",
        details: [
          "Monitors harvested voltage, estimated charging current/power (mW), and individual battery cell balances in real time.",
        ],
      },
      {
        name: "All-in-One Component Testing",
        visibility: "Public",
        repoUrl: "https://github.com/ashishpandey369/all_in_one_testing",
        summary:
          "Implements a 3-second hold power-latch boot sequence and PWM TFT backlight control (15% to 100% + sleep).",
        details: [
          "Enforces intentional 3 s button hold at boot before latching power, preventing accidental battery drain in portable rigs.",
        ],
      },
    ],
  },
  dsp: {
    category: "Signal Processing & Storage",
    title: "MATLAB DSP & Non-Volatile Memory",
    intro:
      "Multi-domain digital signal analysis for hardware fault diagnostics and persistent on-chip NVS/EEPROM storage.",
    projects: [
      {
        name: "PCB-DegradeDSP",
        visibility: "Public",
        repoUrl: "https://github.com/ashishpandey369/PCB-DegradeDSP",
        summary:
          "Detects progressive PCB degradation early using multi-domain signal analysis in MATLAB.",
        details: [
          "Extracts time, frequency, and multi-domain signal features to identify subtle trace/board degradation before failure.",
        ],
      },
      {
        name: "IR Universal Remote & Women Safety Node",
        visibility: "Public / Private",
        repoUrl: "https://github.com/ashishpandey369/IR-Universal-Remote",
        summary:
          "Persists captured IR frames in EEPROM and Wi-Fi/GPS state in ESP32 NVS (Preferences) across reboots.",
        details: [
          "Used structured EEPROM slots (512 bytes, 0x42 magic check) and ESP32 Preferences namespaces for power-loss resilience.",
        ],
      },
    ],
  },
};

function setupProtocolDialogs() {
  const dialog = document.getElementById("protocol-dialog");
  const dialogCategory = document.getElementById("dialog-category");
  const dialogTitle = document.getElementById("dialog-title");
  const dialogIntro = document.getElementById("dialog-intro");
  const dialogList = document.getElementById("dialog-projects");
  const buttons = Array.from(document.querySelectorAll(".view-more-btn"));

  if (!dialog || !dialogTitle || !dialogList || buttons.length === 0) return;

  function openProtocol(key) {
    const spec = PROTOCOL_SPECS[key];
    if (!spec) return;

    dialogCategory.textContent = spec.category;
    dialogTitle.textContent = spec.title;
    dialogIntro.textContent = spec.intro;

    const nodes = spec.projects.map((proj) => {
      const card = document.createElement("article");
      card.className = "impl-item";

      const head = document.createElement("div");
      head.className = "impl-head";

      const name = document.createElement("h3");
      name.className = "impl-name";
      name.textContent = proj.name;

      const badge = document.createElement("span");
      badge.className =
        proj.visibility.includes("Private") || proj.visibility.includes("Lab")
          ? "visibility-badge is-private"
          : "visibility-badge";
      badge.textContent = proj.visibility;

      head.append(name, badge);

      const summary = document.createElement("p");
      summary.className = "impl-summary";
      summary.textContent = proj.summary;

      const ul = document.createElement("ul");
      ul.className = "impl-details";
      for (const line of proj.details) {
        const li = document.createElement("li");
        li.textContent = line;
        ul.appendChild(li);
      }

      const footer = document.createElement("div");
      footer.className = "impl-footer";
      if (proj.repoUrl) {
        const link = document.createElement("a");
        link.className = "project-link";
        link.href = proj.repoUrl;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = "View Project Repository →";
        footer.appendChild(link);
      } else {
        const note = document.createElement("span");
        note.className = "project-note";
        note.textContent = "Private / Local Lab Implementation";
        footer.appendChild(note);
      }

      card.append(head, summary, ul, footer);
      return card;
    });

    dialogList.replaceChildren(...nodes);
    dialog.showModal();
  }

  for (const btn of buttons) {
    btn.addEventListener("click", () => {
      openProtocol(btn.dataset.protocol);
    });
  }
}

document.addEventListener("DOMContentLoaded", setupProtocolDialogs);
