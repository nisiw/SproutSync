(function() {
	'use strict';

	var LANGUAGE_KEY = 'sproutsync-language';
	var THEME_KEY = 'sproutsync-theme';
	var supportedLanguages = ['en', 'sq', 'fr', 'de', 'pl', 'es'];
	var supportedThemes = ['light', 'dark'];

	var dictionaries = {
		en: {
			languageName: 'English',
			settings: 'Settings',
			notifications: 'Notifications',
			logout: 'Logout',
			noNotifications: 'No notifications yet.',
			recent: 'recent',
			navHome: 'Home',
			navDiagnose: 'Diagnose',
			navPlants: 'Plants',
			navDevices: 'Devices',
			primaryNavigation: 'Primary navigation',
			openCamera: 'Open camera',
			backToHome: 'Back to home',
			close: 'Close',
			themeSaved: 'Theme saved.',
			languageSaved: 'Language updated.',
			comingSoon: 'This setting is coming soon.',
			headerTitle: 'Settings',
			heroTitle: 'Control Center',
			heroCopy: 'Tune the app experience, open the service manual, and manage your SproutSync preferences.',
			manualTitle: 'Service Manual',
			manualCopy: 'Open setup, scanning, watering, and device-care guidance.',
			openButton: 'Open',
			themeTitle: 'Theme',
			themeCopy: 'Switch between light and dark mode. Your choice is saved.',
			lightTheme: 'Light theme',
			darkTheme: 'Dark theme',
			languageTitle: 'Language',
			languageCopy: 'Change the app language everywhere.',
			pushTitle: 'Push Alerts',
			syncTitle: 'Cloud Backup',
			privacyTitle: 'Privacy Tools',
			settingsDeviceTitle: 'Device Diagnostics',
			deviceCopy: 'Open the existing Cube-Monitor settings page.',
			dummyCopy: 'Coming soon.',
			setup: 'Setup',
			connect: 'Connect',
			review: 'Review',
			manualModalTitle: 'Service Manual',
			manualModalCopy: 'Quick guide for everyday SproutSync care.',
			closeManual: 'Close manual',
			stepOneTitle: 'Scan plants in good light',
			stepOneCopy: 'Hold the camera steady and keep the full leaf or flower inside the frame.',
			stepTwoTitle: 'Save confirmed plants',
			stepTwoCopy: 'After a scan, add the plant to your garden so notifications and history can track it.',
			stepThreeTitle: 'Check health alerts',
			stepThreeCopy: 'Open the notification bell for watering, device, and diagnosis messages.',
			stepFourTitle: 'Maintain devices',
			stepFourCopy: 'Keep Cube-Monitor online and recalibrate sensors when readings look unusual.',
			homeTitle: 'Your Garden',
			homeCopy: 'Keep track of your botanical journey and plant health trends.',
			emptyGarden: 'Start building your garden by adding your first plant.',
			weatherHumidity: 'Humidity',
			weatherWind: 'Wind',
			weatherUv: 'UV Index',
			weatherFeelsLike: 'Feels Like',
			weatherSunrise: 'Sunrise',
			weatherSunset: 'Sunset',
			weatherVisibility: 'Visibility',
			weatherPressure: 'Pressure',
			weatherClouds: 'Clouds',
			weatherPlantTip: 'Plant Tip',
			weatherLocationUnavailable: 'Location unavailable',
			weatherUnavailable: 'Weather unavailable',
			weatherLocationDenied: 'Location denied',
			weatherLoading: 'Loading...',
			weatherLocating: 'Locating...',
			weatherFeels: 'Feels',
			weatherPerfectTip: 'Perfect gardening weather! Great day for repotting or trimming. Plants will love the sunlight today.',
			weatherRainTip: 'Rainy weather means indoor plants may dry more slowly. Check soil before watering.',
			weatherHotTip: 'Hot weather can dry containers quickly. Check moisture and move sensitive plants out of harsh afternoon sun.',
			weatherColdTip: 'Cold weather can stress tropical plants. Keep them away from drafts and chilly windows.',
			weatherCloudTip: 'Cloudy light is gentle. Rotate plants so each side gets even exposure.',
			plantTools: 'Plant Tools',
			plantToolsCopy: 'Camera-powered diagnostics for your garden',
			lightMeter: 'Light Meter',
			lightMeterCopy: "Measure light levels for your plant's needs",
			potMeasure: 'Pot Measure',
			potMeasureCopy: "Estimate your pot's diameter and volume",
			cameraWillOpen: 'Camera will open here',
			brightness: 'Brightness',
			lightLevel: 'Light Level',
			startMeasuring: 'Start Measuring',
			stop: 'Stop',
			average: 'Avg (5s)',
			peak: 'Peak',
			min: 'Min',
			deepShadeScale: 'Deep shade <5%',
			lowLightScale: 'Low light 5-20%',
			mediumLightScale: 'Medium 20-60%',
			brightLightScale: 'Bright 60-85%',
			directLightScale: 'Direct / intense >85%',
			referenceObject: 'Reference object (helps accuracy)',
			coin: 'Coin',
			card: 'Card',
			a4Width: 'A4 width',
			measurementResult: 'Measurement Result',
			diameter: 'Diameter',
			potSize: 'Pot Size',
			volume: 'Volume',
			category: 'category',
			litresEst: 'litres (est.)',
			startCamera: 'Start Camera',
			capture: 'Capture',
			positionPot: 'Position pot...',
			potMeasureHelp: 'Place a reference object next to the pot. The tool estimates diameter from the circular rim shape using edge detection.',
			scanTitle: 'Scan a Plant',
			scanCopy: 'Point your camera at a plant to identify it, then add it to your garden.',
			cameraAccess: 'Requesting camera access...',
			cameraDeniedUpload: 'Camera access denied. You can still upload a photo.',
			cameraDenied: 'Camera access denied',
			frameHint: 'Position the plant within the frame for the best result.',
			uploadPlantImage: 'Upload plant image',
			restartCamera: 'Restart camera',
			capturePlantPhoto: 'Capture plant photo',
			confidence: 'Confidence',
			inYourSpecies: 'In your species',
			newSpecies: 'New species',
			addToPlants: 'Add to my plants',
			saving: 'Saving...',
			added: 'Added',
			seeDiagnosis: 'See Diagnosis',
			unknownPlant: 'Unknown plant',
			alreadyAdded: 'Already added to your garden.',
			plantAdded: '{name} was added to your garden.',
			cameraNotReady: 'Camera is not ready yet.',
			plantScanFailed: 'Plant scan failed. Try another photo.',
			plantScanConnectionFailed: 'Plant scan failed. Check your connection and try again.',
			couldNotSavePlant: 'Could not save the plant.',
			couldNotSaveTryAgain: 'Could not save the plant. Try again.',
			scanningPlantNet: 'Scanning plant with Pl@ntNet...',
			identifyingPlant: 'Identifying plant...',
			matchedSproutSync: 'Matched in SproutSync',
			notSavedSpecies: 'Not in your saved species yet',
			notMatchedLocal: 'Not matched to your local species yet',
			plantsTitle: 'Scan History',
			plantsUnavailable: 'Plants unavailable',
			noScans: 'No scanned plants yet',
			noPlantsAdded: "You haven't added any plants to your garden.",
			scanFirstPlant: 'Scan Your First Plant',
			allScans: 'All Scans',
			unhealthy: 'Unhealthy',
			favorites: 'Favorites',
			crops: 'Crops',
			chooseFavorites: 'Choose Favorites',
			chooseFavoritesCopy: 'Select the plants you want to see under Favorites.',
			closeFavorites: 'Close favorites',
			saveFavorites: 'Save Favorites',
			viewDiagnosis: 'View Diagnosis',
			scanInsights: 'Scan Insights',
			totalScans: 'Total Scans',
			healthyRate: 'Healthy Rate',
			pendingTasks: 'Pending Tasks',
			loadMoreHistory: 'Load More\nHistory',
			criticalAttention: 'Critical Attention',
			needsMoreSoil: 'Needs More Soil',
			needsMoreSoilDetail: 'Soil level is low. Add fresh nutrient-rich soil around the base.',
			needsWater: 'Needs Water',
			needsWaterDetail: 'Soil moisture is low. Immediate watering required.',
			overwatered: 'Overwatered',
			overwateredDetail: 'Soil moisture is above the ideal range.',
			needsAttention: 'Needs Attention',
			needsAttentionDetail: 'Plant health is declining and should be checked.',
			conditionsStable: 'Conditions look stable.',
			diagnosisTitle: 'Diagnosis',
			diagnosisCopy: 'Based on live sensor readings and the latest leaf scan. A few things need your attention.',
			plantDiagnosis: 'Plant Diagnosis',
			newScan: 'New Scan',
			diagnosticReport: 'Diagnostic Report',
			freshScan: 'Fresh Scan',
			needsAttentionUpper: 'Needs Attention',
			overallHealthScore: 'Overall Health Score',
			liveReadings: 'Live Readings',
			detectedIssues: 'Detected Issues',
			recommendedAction: 'Recommended Action',
			careHistory: 'Care History',
			markWatered: 'Mark As Watered',
			rescanPlant: 'Re-Scan Plant',
			plantAssistant: 'Plant Assistant',
			sproutSyncCare: 'SproutSync Care',
			closePlantChat: 'Close plant chat',
			openPlantChat: 'Open plant chat',
			chatPrompt: 'Ask me about watering, light, humidity, temperature, soil, or what the scan means.',
			chatPlaceholder: 'Ask about this plant...',
			sendPlantQuestion: 'Send plant question',
			deviceTitle: 'Cube-Monitor Settings',
			deviceCopyFull: 'Configure and monitor your SproutSync device connection and sensors.',
			connectedDevices: 'Connected Devices',
			connectionSummary: 'Connection Summary',
			sensorStatus: 'Sensor Status & Calibration',
			powerSolar: 'Power & Solar',
			networkHotspot: 'Network & Hotspot',
			hotspotSettings: 'Hotspot Settings',
			configure: 'Configure',
			change: 'Change',
			deviceSettings: 'Device Settings',
			updateDeviceSettings: 'Update the Cube-Monitor connection setting.',
			networkPriority: 'Network Priority',
			configureHotspot: 'Configure the Cube-Monitor local hotspot.',
			chooseNetwork: 'Choose which network the device should prefer.',
			saveHotspot: 'Save Hotspot',
			savePriority: 'Save Priority',
			hotspotSaved: 'Hotspot settings saved.',
			networkPriorityUpdated: 'Network priority updated.',
			alertDismissed: 'Alert dismissed.',
			calibrating: 'Calibrating',
			done: 'Done',
			calibrationStarted: '{sensor} calibration started.',
			calibratedSuccessfully: '{sensor} calibrated successfully.',
			lowPowerOn: 'Low power mode on',
			lowPowerOff: 'Low power mode off',
			lowPowerEnabled: 'Low Power Mode enabled.',
			lowPowerDisabled: 'Low Power Mode disabled.',
			currentlyOn: 'Currently switch (ON)',
			currentlyOff: 'Currently switch (OFF)',
			closeSettings: 'Close settings',
			hotspotSsid: 'Hotspot SSID',
			password: 'Password',
			primaryNetwork: 'Primary Network',
			backupNetwork: 'Backup Network',
			deviceOnline: 'Online',
			deviceActive: '(Active)',
			wifiActive: 'active',
			strong: 'Strong',
			signal: 'Signal',
			soilMoisture: 'Soil Moisture',
			soilPh: 'Soil pH',
			lightIntensity: 'Light Intensity',
			airTempHumidity: 'Air Temp & Humidity',
			soilTemp: 'Soil Temp',
			calibrate: 'Calibrate',
			batteryLevel: 'Battery level',
			estimatedDays: 'Estimated 15 days',
			solarInput: 'Solar Input',
			lowPowerMode: 'Low Power Mode',
			wifiCellularPriority: 'WiFi/Cellular Priority',
			loginTitle: 'Welcome Back',
			loginCopy: 'Sign in to keep tracking your plants and sensors.',
			username: 'Username',
			forgotPassword: 'Forgot Password?',
			signIn: 'Sign In',
			orSignInWith: 'or sign in with',
			noAccount: "Don't have an account?",
			register: 'Register',
			createAccount: 'Create Account',
			registerCopy: 'Join the SproutSync community and start monitoring your urban jungle today.',
			firstName: 'First Name',
			lastName: 'Last Name',
			emailAddress: 'Email Address',
			signUp: 'Sign Up',
			alreadyAccount: 'Already have an account?',
			loginHere: 'Login here',
			orRegisterWith: 'Or register with',
			introMolecularTitle: 'Molecular Analysis',
			introMolecularCopy: 'Understand your plants at a cellular level.',
			introGrowthTitle: 'Smart Growth Tracking',
			introGrowthCopy: 'Precision monitoring for every leaf.',
			introSoilTitle: 'Smart Soil Health',
			introSoilCopy: 'Monitor pH, nitrogen, and moisture levels in real-time.',
			introCareTitle: 'Automated Care',
			introCareCopy: 'Schedule smart irrigation and misting to keep your botanical ecosystem thriving.',
			introCtaTitle: 'Your urban jungle, synchronized.',
			introCtaCopy: 'Join the next generation of botanical care.',
			alertNotification: 'Alert Notification',
			plantsNotWatered: 'Plants are not watered!',
			plantsNeedLight: "Plants don't have enough light!",
			indoor: 'Indoor',
			plant: 'Plant',
			newPlant: 'New Plant'
		}
	};

	var languageValues = {
		sq: {
			languageName: 'Shqip',
			settings: 'Cilesimet',
			notifications: 'Njoftime',
			logout: 'Dil',
			noNotifications: 'Nuk ka njoftime.',
			recent: 'te fundit',
			navHome: 'Kreu',
			navDiagnose: 'Diagnoza',
			navPlants: 'Bimet',
			navDevices: 'Pajisjet',
			openCamera: 'Hap kameren',
			themeSaved: 'Tema u ruajt.',
			languageSaved: 'Gjuha u perditesua.',
			comingSoon: 'Ky cilesim vjen se shpejti.',
			headerTitle: 'Cilesimet',
			heroTitle: 'Qendra e Kontrollit',
			heroCopy: 'Rregullo pervojen e aplikacionit, hap manualin e sherbimit dhe menaxho preferencat.',
			manualTitle: 'Manuali i Sherbimit',
			manualCopy: 'Hap udhezime per konfigurim, skanim, ujitje dhe kujdes per pajisjen.',
			openButton: 'Hap',
			themeTitle: 'Tema',
			themeCopy: 'Kalo midis temes se hapur dhe te erret. Zgjedhja ruhet.',
			languageTitle: 'Gjuha',
			languageCopy: 'Ndrysho gjuhen e aplikacionit kudo.',
			pushTitle: 'Njoftime Push',
			syncTitle: 'Rezervim ne Cloud',
			privacyTitle: 'Mjetet e Privatesise',
			settingsDeviceTitle: 'Diagnostika e Pajisjes',
			deviceCopy: 'Hap faqen ekzistuese te cilesimeve Cube-Monitor.',
			dummyCopy: 'Se shpejti.',
			setup: 'Konfiguro',
			connect: 'Lidh',
			review: 'Rishiko',
			manualModalTitle: 'Manuali i Sherbimit',
			manualModalCopy: 'Udhezues i shpejte per kujdesin e perditshem SproutSync.',
			stepOneTitle: 'Skano bimet ne drite te mire',
			stepOneCopy: 'Mbaje kameren qendrueshem dhe fletan ose lulen brenda kornizes.',
			stepTwoTitle: 'Ruaj bimet e konfirmuara',
			stepTwoCopy: 'Pas skanimit, shto bimen ne kopsht qe historia dhe njoftimet ta ndjekin.',
			stepThreeTitle: 'Kontrollo alarmet e shendetit',
			stepThreeCopy: 'Hap zile njoftimesh per mesazhe ujitjeje, pajisjeje dhe diagnoze.',
			stepFourTitle: 'Mirembaj pajisjet',
			stepFourCopy: 'Mbaje Cube-Monitor online dhe rikalibro sensoret kur leximet duken te pazakonta.',
			homeTitle: 'Kopshti Yt',
			homeCopy: 'Ndiq udhetimin botanik dhe shendetin e bimeve.',
			plantTools: 'Mjetet e Bimeve',
			plantToolsCopy: 'Diagnostike me kamere per kopshtin',
			lightMeter: 'Mates Drite',
			potMeasure: 'Mat Vazot',
			scanTitle: 'Skano Bimen',
			scanCopy: 'Drejto kameren te bima per ta identifikuar dhe shtuar ne kopsht.',
			cameraAccess: 'Po kerkohet aksesi te kamera...',
			frameHint: 'Vendose bimen brenda kornizes per rezultatin me te mire.',
			addToPlants: 'Shto te bimet e mia',
			seeDiagnosis: 'Shiko diagnozen',
			plantsTitle: 'Historia e Skanimeve',
			allScans: 'Te gjitha',
			unhealthy: 'Jo te shendetshme',
			favorites: 'Te preferuara',
			crops: 'Kultura',
			chooseFavorites: 'Zgjidh te Preferuarat',
			viewDiagnosis: 'Shiko Diagnozen',
			scanInsights: 'Te Dhena Skanimi',
			diagnosisTitle: 'Diagnoza',
			plantDiagnosis: 'Diagnoza e Bimes',
			newScan: 'Skanim i Ri',
			deviceTitle: 'Cilesimet Cube-Monitor',
			deviceCopyFull: 'Konfiguro dhe monitoro lidhjen dhe sensoret SproutSync.',
			connectedDevices: 'Pajisjet e Lidhura',
			connectionSummary: 'Permbledhje Lidhjeje',
			sensorStatus: 'Sensoret dhe Kalibrimi',
			powerSolar: 'Energjia dhe Solari',
			networkHotspot: 'Rrjeti dhe Hotspot',
			hotspotSettings: 'Cilesimet Hotspot',
			configure: 'Konfiguro',
			change: 'Ndrysho',
			deviceSettings: 'Cilesimet e Pajisjes',
			loginTitle: 'Mire se u ktheve',
			loginCopy: 'Hyr per te ndjekur bimet dhe sensoret.',
			username: 'Emri i perdoruesit',
			password: 'Fjalekalimi',
			signIn: 'Hyr',
			register: 'Regjistrohu',
			createAccount: 'Krijo Llogari',
			signUp: 'Regjistrohu'
		},
		fr: {
			languageName: 'Francais',
			settings: 'Parametres',
			logout: 'Deconnexion',
			noNotifications: 'Aucune notification.',
			recent: 'recentes',
			navHome: 'Accueil',
			navDiagnose: 'Diagnostic',
			navPlants: 'Plantes',
			navDevices: 'Appareils',
			openCamera: 'Ouvrir la camera',
			themeSaved: 'Theme enregistre.',
			languageSaved: 'Langue mise a jour.',
			comingSoon: 'Ce reglage arrive bientot.',
			headerTitle: 'Parametres',
			heroTitle: 'Centre de Controle',
			heroCopy: 'Ajuste l experience de l app, ouvre le manuel de service et gere tes preferences SproutSync.',
			manualTitle: 'Manuel de Service',
			manualCopy: 'Ouvre les guides de configuration, scan, arrosage et entretien de l appareil.',
			openButton: 'Ouvrir',
			themeTitle: 'Theme',
			themeCopy: 'Passe du mode clair au mode sombre. Ton choix est enregistre.',
			languageTitle: 'Langue',
			languageCopy: 'Change la langue de toute l application.',
			pushTitle: 'Alertes Push',
			syncTitle: 'Sauvegarde Cloud',
			privacyTitle: 'Outils Confidentialite',
			settingsDeviceTitle: 'Diagnostic Appareil',
			deviceCopy: 'Ouvre la page existante des reglages Cube-Monitor.',
			dummyCopy: 'Bientot disponible.',
			setup: 'Configurer',
			connect: 'Connecter',
			review: 'Verifier',
			manualModalTitle: 'Manuel de Service',
			manualModalCopy: 'Guide rapide pour l entretien quotidien de SproutSync.',
			stepOneTitle: 'Scanner avec une bonne lumiere',
			stepOneCopy: 'Garde la camera stable et place toute la feuille ou fleur dans le cadre.',
			stepTwoTitle: 'Enregistrer les plantes confirmees',
			stepTwoCopy: 'Apres un scan, ajoute la plante au jardin pour activer historique et notifications.',
			stepThreeTitle: 'Verifier les alertes sante',
			stepThreeCopy: 'Ouvre la cloche pour les messages d arrosage, appareil et diagnostic.',
			stepFourTitle: 'Entretenir les appareils',
			stepFourCopy: 'Garde Cube-Monitor en ligne et recalibre les capteurs si les mesures semblent etranges.',
			homeTitle: 'Ton Jardin',
			homeCopy: 'Suis ton parcours botanique et la sante de tes plantes.',
			plantTools: 'Outils Plantes',
			plantToolsCopy: 'Diagnostics avec camera pour ton jardin',
			lightMeter: 'Luxmetre',
			potMeasure: 'Mesure Pot',
			scanTitle: 'Scanner une Plante',
			scanCopy: 'Pointe la camera vers une plante pour l identifier et l ajouter au jardin.',
			cameraAccess: 'Demande acces camera...',
			frameHint: 'Place la plante dans le cadre pour le meilleur resultat.',
			addToPlants: 'Ajouter a mes plantes',
			seeDiagnosis: 'Voir le diagnostic',
			plantsTitle: 'Historique des Scans',
			allScans: 'Tous les scans',
			unhealthy: 'Malades',
			favorites: 'Favoris',
			crops: 'Cultures',
			chooseFavorites: 'Choisir Favoris',
			viewDiagnosis: 'Voir Diagnostic',
			scanInsights: 'Infos des Scans',
			diagnosisTitle: 'Diagnostic',
			plantDiagnosis: 'Diagnostic Plante',
			newScan: 'Nouveau Scan',
			deviceTitle: 'Parametres Cube-Monitor',
			deviceCopyFull: 'Configure et surveille la connexion et les capteurs SproutSync.',
			connectedDevices: 'Appareils Connectes',
			connectionSummary: 'Resume Connexion',
			sensorStatus: 'Capteurs et Calibration',
			powerSolar: 'Alimentation et Solaire',
			networkHotspot: 'Reseau et Hotspot',
			hotspotSettings: 'Parametres Hotspot',
			configure: 'Configurer',
			change: 'Changer',
			deviceSettings: 'Parametres Appareil',
			loginTitle: 'Bon retour',
			loginCopy: 'Connecte-toi pour suivre tes plantes et capteurs.',
			username: 'Nom utilisateur',
			password: 'Mot de passe',
			signIn: 'Connexion',
			register: 'Creer un compte',
			createAccount: 'Creer un Compte',
			signUp: 'Inscription'
		},
		de: {
			languageName: 'Deutsch',
			settings: 'Einstellungen',
			notifications: 'Benachrichtigungen',
			logout: 'Abmelden',
			noNotifications: 'Noch keine Benachrichtigungen.',
			recent: 'aktuell',
			navHome: 'Start',
			navDiagnose: 'Diagnose',
			navPlants: 'Pflanzen',
			navDevices: 'Gerate',
			openCamera: 'Kamera offnen',
			themeSaved: 'Design gespeichert.',
			languageSaved: 'Sprache aktualisiert.',
			comingSoon: 'Diese Einstellung kommt bald.',
			headerTitle: 'Einstellungen',
			heroTitle: 'Kontrollzentrum',
			heroCopy: 'Passe die App an, offne das Handbuch und verwalte deine SproutSync-Einstellungen.',
			manualTitle: 'Servicehandbuch',
			manualCopy: 'Offne Anleitungen zu Einrichtung, Scans, Bewasserung und Geratepflege.',
			openButton: 'Offnen',
			themeTitle: 'Design',
			themeCopy: 'Wechsle zwischen hellem und dunklem Modus. Deine Auswahl wird gespeichert.',
			languageTitle: 'Sprache',
			languageCopy: 'Andert die App-Sprache uberall.',
			pushTitle: 'Push-Warnungen',
			syncTitle: 'Cloud-Backup',
			privacyTitle: 'Datenschutztools',
			settingsDeviceTitle: 'Geratediagnose',
			deviceCopy: 'Offne die vorhandene Cube-Monitor-Einstellungsseite.',
			dummyCopy: 'Demnachst.',
			setup: 'Einrichten',
			connect: 'Verbinden',
			review: 'Prufen',
			manualModalTitle: 'Servicehandbuch',
			manualModalCopy: 'Kurzanleitung fur die tagliche SproutSync-Pflege.',
			stepOneTitle: 'Pflanzen bei gutem Licht scannen',
			stepOneCopy: 'Halte die Kamera ruhig und das ganze Blatt oder die Blute im Rahmen.',
			stepTwoTitle: 'Bestatigte Pflanzen speichern',
			stepTwoCopy: 'Fuge die Pflanze nach dem Scan deinem Garten hinzu, damit Verlauf und Hinweise sie verfolgen.',
			stepThreeTitle: 'Gesundheitswarnungen prufen',
			stepThreeCopy: 'Offne die Glocke fur Nachrichten zu Bewasserung, Gerat und Diagnose.',
			stepFourTitle: 'Gerate warten',
			stepFourCopy: 'Halte Cube-Monitor online und kalibriere Sensoren neu, wenn Werte ungewohnlich wirken.',
			homeTitle: 'Dein Garten',
			homeCopy: 'Verfolge deine botanische Reise und die Gesundheit deiner Pflanzen.',
			plantTools: 'Pflanzenwerkzeuge',
			plantToolsCopy: 'Kameragestutzte Diagnostik fur deinen Garten',
			lightMeter: 'Lichtmesser',
			potMeasure: 'Topf messen',
			scanTitle: 'Pflanze scannen',
			scanCopy: 'Richte die Kamera auf eine Pflanze, um sie zu erkennen und deinem Garten hinzuzufugen.',
			cameraAccess: 'Kamerazugriff wird angefordert...',
			frameHint: 'Positioniere die Pflanze fur das beste Ergebnis im Rahmen.',
			addToPlants: 'Zu meinen Pflanzen',
			seeDiagnosis: 'Diagnose ansehen',
			plantsTitle: 'Scanverlauf',
			allScans: 'Alle Scans',
			unhealthy: 'Ungesund',
			favorites: 'Favoriten',
			crops: 'Nutzpflanzen',
			chooseFavorites: 'Favoriten wahlen',
			viewDiagnosis: 'Diagnose ansehen',
			scanInsights: 'Scan-Einblicke',
			diagnosisTitle: 'Diagnose',
			plantDiagnosis: 'Pflanzendiagnose',
			newScan: 'Neuer Scan',
			deviceTitle: 'Cube-Monitor Einstellungen',
			deviceCopyFull: 'Konfiguriere und uberwache die SproutSync-Verbindung und Sensoren.',
			connectedDevices: 'Verbundene Gerate',
			connectionSummary: 'Verbindungszusammenfassung',
			sensorStatus: 'Sensorstatus & Kalibrierung',
			powerSolar: 'Strom & Solar',
			networkHotspot: 'Netzwerk & Hotspot',
			hotspotSettings: 'Hotspot-Einstellungen',
			configure: 'Konfigurieren',
			change: 'Andern',
			deviceSettings: 'Gerateeinstellungen',
			loginTitle: 'Willkommen zuruck',
			loginCopy: 'Melde dich an, um Pflanzen und Sensoren weiter zu verfolgen.',
			username: 'Benutzername',
			password: 'Passwort',
			signIn: 'Anmelden',
			register: 'Registrieren',
			createAccount: 'Konto erstellen',
			signUp: 'Registrieren'
		},
		pl: {
			languageName: 'Polski',
			settings: 'Ustawienia',
			notifications: 'Powiadomienia',
			logout: 'Wyloguj',
			noNotifications: 'Brak powiadomien.',
			recent: 'ostatnie',
			navHome: 'Start',
			navDiagnose: 'Diagnoza',
			navPlants: 'Rosliny',
			navDevices: 'Urzadzenia',
			openCamera: 'Otworz kamere',
			themeSaved: 'Motyw zapisany.',
			languageSaved: 'Jezyk zaktualizowany.',
			comingSoon: 'Ta opcja pojawi sie wkrotce.',
			headerTitle: 'Ustawienia',
			heroTitle: 'Centrum Sterowania',
			heroCopy: 'Dostosuj aplikacje, otworz instrukcje serwisowa i zarzadzaj preferencjami SproutSync.',
			manualTitle: 'Instrukcja Serwisowa',
			manualCopy: 'Otworz konfiguracje, skanowanie, podlewanie i wskazowki dla urzadzenia.',
			openButton: 'Otworz',
			themeTitle: 'Motyw',
			themeCopy: 'Przelacz jasny albo ciemny motyw. Wybor zostanie zapisany.',
			languageTitle: 'Jezyk',
			languageCopy: 'Zmien jezyk calej aplikacji.',
			pushTitle: 'Alerty Push',
			syncTitle: 'Kopia w Chmurze',
			privacyTitle: 'Narzedzia Prywatnosci',
			settingsDeviceTitle: 'Diagnostyka Urzadzenia',
			deviceCopy: 'Otworz istniejaca strone ustawien Cube-Monitor.',
			dummyCopy: 'Wkrotce.',
			setup: 'Ustaw',
			connect: 'Polacz',
			review: 'Sprawdz',
			manualModalTitle: 'Instrukcja Serwisowa',
			manualModalCopy: 'Szybki przewodnik codziennej opieki SproutSync.',
			stepOneTitle: 'Skanuj w dobrym swietle',
			stepOneCopy: 'Trzymaj kamere stabilnie i umiesc caly lisc albo kwiat w kadrze.',
			stepTwoTitle: 'Zapisuj potwierdzone rosliny',
			stepTwoCopy: 'Po skanie dodaj rosline do ogrodu, aby wlaczyc historie i powiadomienia.',
			stepThreeTitle: 'Sprawdz alerty zdrowia',
			stepThreeCopy: 'Otworz dzwonek, aby zobaczyc wiadomosci o podlewaniu, urzadzeniu i diagnozie.',
			stepFourTitle: 'Dbaj o urzadzenia',
			stepFourCopy: 'Utrzymuj Cube-Monitor online i kalibruj sensory, gdy odczyty wygladaja dziwnie.',
			homeTitle: 'Twoj Ogrod',
			homeCopy: 'Sledz swoja botaniczna podroz i zdrowie roslin.',
			plantTools: 'Narzedzia',
			plantToolsCopy: 'Diagnostyka ogrodu z kamera',
			lightMeter: 'Miernik Swiatla',
			potMeasure: 'Pomiar Doniczki',
			scanTitle: 'Skanuj Rosline',
			scanCopy: 'Skieruj kamere na rosline, aby ja rozpoznac i dodac do ogrodu.',
			cameraAccess: 'Prosba o dostep do kamery...',
			frameHint: 'Umiesc rosline w kadrze, aby uzyskac najlepszy wynik.',
			addToPlants: 'Dodaj do moich roslin',
			seeDiagnosis: 'Zobacz diagnoze',
			plantsTitle: 'Historia Skanow',
			allScans: 'Wszystkie skany',
			unhealthy: 'Nie zdrowe',
			favorites: 'Ulubione',
			crops: 'Uprawy',
			chooseFavorites: 'Wybierz Ulubione',
			viewDiagnosis: 'Zobacz Diagnoze',
			scanInsights: 'Wnioski ze Skanow',
			diagnosisTitle: 'Diagnoza',
			plantDiagnosis: 'Diagnoza Rosliny',
			newScan: 'Nowy Skan',
			deviceTitle: 'Ustawienia Cube-Monitor',
			deviceCopyFull: 'Konfiguruj i monitoruj polaczenie oraz sensory SproutSync.',
			connectedDevices: 'Polaczone Urzadzenia',
			connectionSummary: 'Podsumowanie Polaczenia',
			sensorStatus: 'Sensory i Kalibracja',
			powerSolar: 'Zasilanie i Solar',
			networkHotspot: 'Siec i Hotspot',
			hotspotSettings: 'Ustawienia Hotspot',
			configure: 'Konfiguruj',
			change: 'Zmien',
			deviceSettings: 'Ustawienia Urzadzenia',
			loginTitle: 'Witaj ponownie',
			loginCopy: 'Zaloguj sie, aby dalej sledzic rosliny i sensory.',
			username: 'Nazwa uzytkownika',
			password: 'Haslo',
			signIn: 'Zaloguj',
			register: 'Zarejestruj',
			createAccount: 'Utworz Konto',
			signUp: 'Zarejestruj'
		},
		es: {
			languageName: 'Espa\u00f1ol',
			settings: 'Ajustes',
			notifications: 'Notificaciones',
			logout: 'Salir',
			noNotifications: 'No hay notificaciones.',
			recent: 'recientes',
			navHome: 'Inicio',
			navDiagnose: 'Diagnosticar',
			navPlants: 'Plantas',
			navDevices: 'Dispositivos',
			openCamera: 'Abrir camara',
			themeSaved: 'Tema guardado.',
			languageSaved: 'Idioma actualizado.',
			comingSoon: 'Esta opcion estara disponible pronto.',
			headerTitle: 'Ajustes',
			heroTitle: 'Centro de Control',
			heroCopy: 'Ajusta la experiencia, abre el manual de servicio y administra tus preferencias SproutSync.',
			manualTitle: 'Manual de Servicio',
			manualCopy: 'Abre guias de configuracion, escaneo, riego y cuidado del dispositivo.',
			openButton: 'Abrir',
			themeTitle: 'Tema',
			themeCopy: 'Cambia entre modo claro y oscuro. Tu eleccion se guarda.',
			languageTitle: 'Idioma',
			languageCopy: 'Cambia el idioma de toda la aplicacion.',
			pushTitle: 'Alertas Push',
			syncTitle: 'Copia en la Nube',
			privacyTitle: 'Herramientas de Privacidad',
			settingsDeviceTitle: 'Diagnostico del Dispositivo',
			deviceCopy: 'Abre la pagina actual de Cube-Monitor.',
			dummyCopy: 'Proximamente.',
			setup: 'Configurar',
			connect: 'Conectar',
			review: 'Revisar',
			manualModalTitle: 'Manual de Servicio',
			manualModalCopy: 'Guia rapida para el cuidado diario de SproutSync.',
			stepOneTitle: 'Escanea con buena luz',
			stepOneCopy: 'Manten la camara estable y la hoja o flor completa dentro del marco.',
			stepTwoTitle: 'Guarda plantas confirmadas',
			stepTwoCopy: 'Despues de escanear, agrega la planta a tu jardin para activar historial y avisos.',
			stepThreeTitle: 'Revisa alertas de salud',
			stepThreeCopy: 'Abre la campana para mensajes de riego, dispositivo y diagnostico.',
			stepFourTitle: 'Manten los dispositivos',
			stepFourCopy: 'Manten Cube-Monitor conectado y recalibra sensores si las lecturas parecen raras.',
			homeTitle: 'Tu Jardin',
			homeCopy: 'Sigue tu recorrido botanico y las tendencias de salud de tus plantas.',
			plantTools: 'Herramientas',
			plantToolsCopy: 'Diagnosticos con camara para tu jardin',
			lightMeter: 'Medidor de Luz',
			potMeasure: 'Medir Maceta',
			scanTitle: 'Escanear Planta',
			scanCopy: 'Apunta la camara a una planta para identificarla y agregarla a tu jardin.',
			cameraAccess: 'Solicitando acceso a camara...',
			frameHint: 'Coloca la planta dentro del marco para mejores resultados.',
			addToPlants: 'Agregar a mis plantas',
			seeDiagnosis: 'Ver diagnostico',
			plantsTitle: 'Historial de Escaneos',
			allScans: 'Todos',
			unhealthy: 'Enfermas',
			favorites: 'Favoritas',
			crops: 'Cultivos',
			chooseFavorites: 'Elegir Favoritas',
			viewDiagnosis: 'Ver Diagnostico',
			scanInsights: 'Resumen de Escaneos',
			diagnosisTitle: 'Diagnostico',
			plantDiagnosis: 'Diagnostico de Planta',
			newScan: 'Nuevo Escaneo',
			deviceTitle: 'Ajustes de Cube-Monitor',
			deviceCopyFull: 'Configura y monitorea la conexion y sensores de SproutSync.',
			connectedDevices: 'Dispositivos Conectados',
			connectionSummary: 'Resumen de Conexion',
			sensorStatus: 'Sensores y Calibracion',
			powerSolar: 'Energia y Solar',
			networkHotspot: 'Red y Hotspot',
			hotspotSettings: 'Ajustes de Hotspot',
			configure: 'Configurar',
			change: 'Cambiar',
			deviceSettings: 'Ajustes del Dispositivo',
			loginTitle: 'Bienvenido de Nuevo',
			loginCopy: 'Inicia sesion para seguir tus plantas y sensores.',
			username: 'Usuario',
			password: 'Contrasena',
			signIn: 'Iniciar Sesion',
			register: 'Registrarse',
			createAccount: 'Crear Cuenta',
			signUp: 'Registrarse'
		}
	};

	Object.keys(languageValues).forEach(function(language) {
		dictionaries[language] = Object.assign({}, dictionaries.en, languageValues[language]);
	});

	var textToKey = {};
	Object.keys(dictionaries.en).forEach(function(key) {
		var value = dictionaries.en[key];
		if (typeof value === 'string' && value && value.length < 180) {
			textToKey[value.toLowerCase()] = key;
			textToKey[value.replace(/\n/g, ' ').toLowerCase()] = key;
		}
	});

	function normalizeLanguage(language) {
		return supportedLanguages.indexOf(language) === -1 ? 'en' : language;
	}

	function normalizeTheme(theme) {
		return supportedThemes.indexOf(theme) === -1 ? 'light' : theme;
	}

	function getLanguage() {
		return normalizeLanguage(localStorage.getItem(LANGUAGE_KEY) || document.documentElement.lang || 'en');
	}

	function getTheme() {
		return normalizeTheme(localStorage.getItem(THEME_KEY) || document.documentElement.dataset.theme || 'light');
	}

	function format(value, params) {
		if (!params) return value;
		return String(value).replace(/\{([a-zA-Z0-9_]+)\}/g, function(match, name) {
			return Object.prototype.hasOwnProperty.call(params, name) ? params[name] : match;
		});
	}

	function t(key, params, language) {
		var lang = normalizeLanguage(language || getLanguage());
		var dict = dictionaries[lang] || dictionaries.en;
		return format(Object.prototype.hasOwnProperty.call(dict, key) ? dict[key] : (dictionaries.en[key] || key), params);
	}

	function findImplicitKey(text) {
		var normalized = String(text || '').replace(/\s+/g, ' ').trim().toLowerCase();
		return textToKey[normalized] || null;
	}

	function setText(element, value) {
		if (element.dataset.ssI18nMode === 'html') {
			element.innerHTML = value;
		} else {
			element.textContent = value;
		}
	}

	function translateElement(element) {
		var key = element.dataset.ssI18n || element.dataset.i18n || element.dataset.ssI18nText;
		if (key) setText(element, t(key));

		var placeholderKey = element.dataset.ssI18nPlaceholder;
		if (placeholderKey) element.setAttribute('placeholder', t(placeholderKey));

		var ariaKey = element.dataset.ssI18nAria;
		if (ariaKey) element.setAttribute('aria-label', t(ariaKey));

		var titleKey = element.dataset.ssI18nTitle;
		if (titleKey) element.setAttribute('title', t(titleKey));

		var valueKey = element.dataset.ssI18nValue;
		if (valueKey) element.setAttribute('value', t(valueKey));

		if (element.dataset.ssI18nCount) {
			element.textContent = (element.dataset.count || '0') + ' ' + t(element.dataset.ssI18nCount);
		}
	}

	function translateImplicitText(root) {
		var walker = document.createTreeWalker(root || document.body, NodeFilter.SHOW_TEXT, {
			acceptNode: function(node) {
				if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
				var parent = node.parentElement;
				if (!parent || parent.closest('[data-ss-no-i18n], script, style, textarea, code, pre')) return NodeFilter.FILTER_REJECT;
				if (parent.childNodes.length !== 1 && !findImplicitKey(node.nodeValue)) return NodeFilter.FILTER_REJECT;
				return NodeFilter.FILTER_ACCEPT;
			}
		});
		var nodes = [];
		while (walker.nextNode()) nodes.push(walker.currentNode);
		nodes.forEach(function(node) {
			if (!node.__ssI18nKey) node.__ssI18nKey = findImplicitKey(node.nodeValue);
			if (node.__ssI18nKey) node.nodeValue = t(node.__ssI18nKey);
		});
	}

	function applyTranslations(root) {
		var scope = root || document;
		scope.querySelectorAll('[data-ss-i18n], [data-i18n], [data-ss-i18n-text], [data-ss-i18n-placeholder], [data-ss-i18n-aria], [data-ss-i18n-title], [data-ss-i18n-value], [data-ss-i18n-count]').forEach(translateElement);
		if (scope.body || scope.nodeType === 1) translateImplicitText(scope.body || scope);
		document.documentElement.lang = getLanguage();
		document.dispatchEvent(new CustomEvent('sproutsync:language-applied', { detail: { language: getLanguage() } }));
	}

	function setLanguage(language, options) {
		var lang = normalizeLanguage(language);
		localStorage.setItem(LANGUAGE_KEY, lang);
		document.documentElement.lang = lang;
		applyTranslations(document);
		window.dispatchEvent(new CustomEvent('sproutsync-language-change', { detail: { language: lang } }));
		window.dispatchEvent(new CustomEvent('sproutsync:language-change', { detail: { language: lang } }));
		if (options && options.notify) showToast(t('languageSaved', null, lang));
		return lang;
	}

	function applyTheme(theme) {
		var selected = normalizeTheme(theme || getTheme());
		document.documentElement.dataset.theme = selected;
		document.documentElement.classList.toggle('dark', selected === 'dark');
		document.documentElement.classList.toggle('light', selected !== 'dark');
		document.querySelectorAll('[data-ss-theme-active]').forEach(function(element) {
			element.classList.toggle('active', element.dataset.ssThemeActive === selected);
			element.setAttribute('aria-pressed', element.dataset.ssThemeActive === selected ? 'true' : 'false');
		});
		document.dispatchEvent(new CustomEvent('sproutsync:theme-applied', { detail: { theme: selected } }));
		return selected;
	}

	function setTheme(theme, options) {
		var selected = normalizeTheme(theme);
		localStorage.setItem(THEME_KEY, selected);
		applyTheme(selected);
		window.dispatchEvent(new CustomEvent('sproutsync-theme-change', { detail: { theme: selected } }));
		window.dispatchEvent(new CustomEvent('sproutsync:theme-change', { detail: { theme: selected } }));
		if (options && options.notify) showToast(t('themeSaved'));
		return selected;
	}

	function showToast(message) {
		var toast = document.querySelector('[data-ss-toast]') || document.getElementById('settings-toast') || document.getElementById('device-toast');
		if (!toast) return;
		toast.textContent = message;
		toast.classList.add('show');
		window.clearTimeout(showToast.timer);
		showToast.timer = window.setTimeout(function() {
			toast.classList.remove('show');
		}, 2200);
	}

	function initControls() {
		document.querySelectorAll('[data-ss-language-select]').forEach(function(select) {
			select.value = getLanguage();
			select.addEventListener('change', function() {
				setLanguage(select.value, { notify: true });
			});
		});
		document.querySelectorAll('[data-ss-theme-set]').forEach(function(button) {
			button.addEventListener('click', function() {
				setTheme(button.dataset.ssThemeSet, { notify: true });
			});
		});
	}

	window.SproutSync = Object.assign(window.SproutSync || {}, {
		languages: supportedLanguages.slice(),
		dictionaries: dictionaries,
		t: t,
		getLanguage: getLanguage,
		setLanguage: setLanguage,
		getTheme: getTheme,
		setTheme: setTheme,
		applyTheme: applyTheme,
		applyTranslations: applyTranslations,
		showToast: showToast
	});

	window.SS_I18N = dictionaries;
	window.ssApplyLanguage = function(language) { return setLanguage(language || getLanguage()); };
	window.setTheme = function(theme) { return setTheme(theme, { notify: true }); };
	window.setLanguage = function(language) { return setLanguage(language, { notify: true }); };

	applyTheme(getTheme());

	document.addEventListener('DOMContentLoaded', function() {
		initControls();
		applyTheme(getTheme());
		applyTranslations(document);
	});

	new MutationObserver(function(mutations) {
		mutations.forEach(function(mutation) {
			mutation.addedNodes.forEach(function(node) {
				if (node.nodeType === 1 && !node.matches('script, style')) {
					applyTranslations(node);
				}
			});
		});
	}).observe(document.documentElement, { childList: true, subtree: true });
})();
