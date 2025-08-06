package db

import (
    "fmt"
    "log"
    "os"
    "time"

    "gorm.io/driver/postgres"
    "gorm.io/gorm"
)

var DB *gorm.DB

func Connect() {
    user := os.Getenv("DB_USER")
    password := os.Getenv("DB_PASSWORD")
    dbname := os.Getenv("DB_NAME")
    host := os.Getenv("DB_HOST")
    port := os.Getenv("DB_PORT")

    fmt.Println(user, password, dbname, host, port, " are the credentials to connect the databse")

    dsn := fmt.Sprintf(
        "host=%s user=%s password=%s dbname=%s port=%s sslmode=disable",
        host, user, password, dbname, port,
    )

    var err error
    maxRetries := 10
    for i := 0; i < maxRetries; i++ {
        DB, err = gorm.Open(postgres.Open(dsn), &gorm.Config{})
        if err == nil {
            // Try pinging database to confirm connection is alive
            sqlDB, err2 := DB.DB()
            if err2 == nil {
                err2 = sqlDB.Ping()
            }
            if err2 == nil {
                log.Println("Connected to database")
                return
            }
            err = err2
        }

        log.Printf("Failed to connect to database (attempt %d/%d): %v\n", i+1, maxRetries, err)
        time.Sleep(3 * time.Second)
    }

    log.Fatal("Could not connect to database after retries:", err)
}
