package com.examly.springapp.config;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.io.File;
import java.io.IOException;
import java.net.InetSocketAddress;
import java.net.Socket;

public class DatabaseBootstrapper {

    private static final Logger logger = LoggerFactory.getLogger(DatabaseBootstrapper.class);
    private static final int MYSQL_PORT = 3306;

    public static void ensureDatabaseAvailable() {
        String configuredUrl = System.getenv("SPRING_DATASOURCE_URL");
        if (configuredUrl != null && !configuredUrl.isBlank()) {
            logger.info("External datasource URL configured via environment variable. Skipping local MySQL check.");
            return;
        }

        if (isPortReachable("127.0.0.1", MYSQL_PORT, 800)) {
            logger.info("Database service is online and accepting connections on port {}", MYSQL_PORT);
            return;
        }

        logger.warn("MySQL service on port {} is not reachable. Attempting to start local MySQL server...", MYSQL_PORT);

        boolean started = tryStartLocalMysql();
        if (started) {
            // Wait up to 8 seconds for MySQL to accept connections
            for (int i = 0; i < 16; i++) {
                try {
                    Thread.sleep(500);
                } catch (InterruptedException ignored) {}

                if (isPortReachable("127.0.0.1", MYSQL_PORT, 500)) {
                    logger.info("Local MySQL server successfully started on port {}.", MYSQL_PORT);
                    return;
                }
            }
        }

        // If port 3306 is still unreachable, fallback to in-memory H2 database
        if (!isPortReachable("127.0.0.1", MYSQL_PORT, 500)) {
            logger.warn("MySQL database on port {} could not be reached. Activating in-memory H2 database fallback.", MYSQL_PORT);
            System.setProperty("spring.datasource.url", "jdbc:h2:mem:school_db;MODE=MySQL;DATABASE_TO_LOWER=TRUE;DB_CLOSE_DELAY=-1");
            System.setProperty("spring.datasource.driver-class-name", "org.h2.Driver");
            System.setProperty("spring.datasource.username", "sa");
            System.setProperty("spring.datasource.password", "");
            System.setProperty("spring.jpa.database-platform", "org.hibernate.dialect.H2Dialect");
        }
    }

    private static boolean tryStartLocalMysql() {
        try {
            File mysqldExe = new File("C:/Program Files/MySQL/MySQL Server 8.0/bin/mysqld.exe");
            String userHome = System.getProperty("user.home");
            File myIni = new File(userHome, ".mysqldata/my.ini");

            if (mysqldExe.exists() && myIni.exists()) {
                ProcessBuilder pb = new ProcessBuilder(
                        mysqldExe.getAbsolutePath(),
                        "--defaults-file=" + myIni.getAbsolutePath()
                );
                pb.redirectErrorStream(true);
                pb.start();
                return true;
            } else {
                logger.warn("MySQL binary or config not found at {} / {}", mysqldExe.getAbsolutePath(), myIni.getAbsolutePath());
            }
        } catch (Exception e) {
            logger.error("Error attempting to auto-start local MySQL: {}", e.getMessage());
        }
        return false;
    }

    private static boolean isPortReachable(String host, int port, int timeoutMs) {
        try (Socket socket = new Socket()) {
            socket.connect(new InetSocketAddress(host, port), timeoutMs);
            return true;
        } catch (IOException e) {
            return false;
        }
    }
}