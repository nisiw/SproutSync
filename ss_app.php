<?php
if (!function_exists('ss_asset_version')) {
	function ss_asset_version($path) {
		$fullPath = __DIR__ . '/' . ltrim($path, '/');
		return file_exists($fullPath) ? (string) filemtime($fullPath) : (string) time();
	}
}

if (!function_exists('ss_render_bootstrap')) {
	function ss_render_bootstrap() {
		?>
		<script>
			// Apply persisted app state before CSS paints to avoid theme/language flash.
			(function() {
				try {
					var theme = localStorage.getItem('sproutsync-theme') || 'light';
					var language = localStorage.getItem('sproutsync-language') || 'en';
					var languages = ['en', 'sq', 'fr', 'de', 'pl', 'es'];

					if (theme !== 'dark' && theme !== 'light') theme = 'light';
					if (languages.indexOf(language) === -1) language = 'en';

					document.documentElement.dataset.theme = theme;
					document.documentElement.lang = language;
					document.documentElement.classList.toggle('dark', theme === 'dark');
					document.documentElement.classList.toggle('light', theme !== 'dark');
				} catch (error) {
					document.documentElement.dataset.theme = 'light';
					document.documentElement.classList.add('light');
				}
			})();
		</script>
		<?php
	}
}

if (!function_exists('ss_render_global_assets')) {
	function ss_render_global_assets() {
		$cssVersion = ss_asset_version('assets/css/sproutsync-theme.css');
		$jsVersion = ss_asset_version('assets/js/sproutsync-state.js');
		?>
		<link rel="stylesheet" href="assets/css/sproutsync-theme.css?v=<?php echo htmlspecialchars($cssVersion, ENT_QUOTES, 'UTF-8'); ?>">
		<script defer src="assets/js/sproutsync-state.js?v=<?php echo htmlspecialchars($jsVersion, ENT_QUOTES, 'UTF-8'); ?>"></script>
		<?php
	}
}
?>
