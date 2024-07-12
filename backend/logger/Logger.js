const winston = require('winston');

// Definieren Sie Ihre Schweregrade.
// Damit können Sie Protokolldateien erstellen,
// Stufen basierend auf der laufenden Umgebung anzeigen oder ausblenden.
const levels = {
    error: 0,
    warn: 1,
    info: 2,
    http: 3,
    debug: 4,
};

// Diese Methode setzt die aktuelle Schweregrad basierend auf
// dem aktuellen NODE_ENV: Zeigen Sie alle Protokollstufen an
// wenn der Server im Entwicklungsmodus gestartet wurde; andernfalls,
// wenn er im Produktionsmodus gestartet wurde, nur Warn- und Fehlermeldungen anzeigen.
const level = () => {
    const env = process.env.NODE_ENV || 'development';
    const isDevelopment = env === 'development';
    return isDevelopment ? 'debug' : 'warn';
};

// Definieren Sie unterschiedliche Farben für jede Stufe.
// Farben machen die Protokollmeldung sichtbarer,
// und ermöglichen es, Nachrichten zu fokussieren oder zu ignorieren.
const colors = {
    error: 'red',
    warn: 'yellow',
    info: 'green',
    http: 'magenta',
    debug: 'white',
};

// Teilen Sie Winston mit, dass Sie die Farben verknüpfen möchten
// die oben definiert sind, mit den Schweregraden.
winston.addColors(colors);

// Wählen Sie das Aussehen Ihres Protokolls aus, indem Sie das Protokollformat anpassen.
const format = winston.format.combine(
    // Fügen Sie den Zeitstempel der Nachricht mit dem bevorzugten Format hinzu
    winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss:ms' }),
    // Teilen Sie Winston mit, dass die Protokolle eingefärbt sein müssen
    winston.format.colorize({ all: true }),
    // Definieren Sie das Format der Nachricht mit Zeitstempel, Schweregrad und Nachricht
    winston.format.printf(
        (info) => `${info.timestamp} ${info.level}: ${info.message}`,
    ),
);

// Definieren Sie, welche Transportmittel der Logger verwenden muss, um Nachrichten auszugeben.
// In diesem Beispiel verwenden wir drei verschiedene Transportmittel.
const transports = [
    // Erlauben Sie die Verwendung der Konsole zum Anzeigen der Nachrichten
    new winston.transports.Console(),
    // Erlauben Sie das Drucken aller Fehlerstufenmeldungen in der error.log-Datei
    new winston.transports.File({
        filename: 'logs/error.log',
        level: 'error',
    }),
    // Erlauben Sie das Drucken aller Fehlermeldungen in der all.log-Datei
    // (auch die Fehlerprotokolle, die auch in der error.log gedruckt werden)
    new winston.transports.File({ filename: 'logs/all.log' }),
];

// Erstellen Sie die Logger-Instanz, die exportiert und zum Protokollieren von Nachrichten verwendet werden muss.
const Logger = winston.createLogger({
    level: level(),
    levels,
    format,
    transports,
});

module.exports = Logger;
