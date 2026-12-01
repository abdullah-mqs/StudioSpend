package main

import (
	"changeme/config"
	"changeme/services"
	"embed"
	"log"

	"github.com/wailsapp/wails/v3/pkg/application"
)

//go:embed all:frontend/dist
var assets embed.FS

func main() {

	if err := config.InitDB(); err != nil {
		log.Fatal(err)
	}

	app := application.New(application.Options{
		Name:        "StudioSpend",
		Description: "Photo studio expense tracker",
		Assets: application.AssetOptions{
			Handler: application.AssetFileServerFS(assets),
		},
		Services: []application.Service{
			application.NewService(&services.ExpenseService{}),
			application.NewService(&services.SalesService{}),
			application.NewService(&services.ShopService{}),
			application.NewService(&services.BackupService{}),
			application.NewService(&services.SettingService{}),
		},
	})

	app.Window.NewWithOptions(application.WebviewWindowOptions{
		Title:            "StudioSpend",
		Width:            1280,
		Height:           800,
		MinWidth:         1024,
		MinHeight:        600,
		InitialPosition:  application.WindowCentered,
		StartState:       application.WindowStateFullscreen,
		BackgroundColour: application.NewRGB(255, 255, 255),
		URL:              "/",
	})

	err := app.Run()
	if err != nil {
		log.Fatal(err)
	}
}
