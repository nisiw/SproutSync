<?php
if (session_status() === PHP_SESSION_NONE) {
	session_start();
}

require_once __DIR__ . '/ss_app.php';

if (!function_exists('ss_e')) {
	function ss_e($value) {
		return htmlspecialchars($value ?? '', ENT_QUOTES, 'UTF-8');
	}
}

if (!function_exists('ss_notification_time')) {
	function ss_notification_time($createdAt) {
		if (empty($createdAt)) {
			return '';
		}

		$timestamp = strtotime($createdAt);
		if (!$timestamp) {
			return '';
		}

		$diff = time() - $timestamp;
		if ($diff < 60) {
			return 'Just now';
		}
		if ($diff < 3600) {
			return floor($diff / 60) . 'm ago';
		}
		if ($diff < 86400) {
			return floor($diff / 3600) . 'h ago';
		}

		return date('M j', $timestamp);
	}
}

if (!function_exists('ss_get_notifications')) {
	function ss_get_notifications($conn) {
		$userId = isset($_SESSION['user_id']) ? (int) $_SESSION['user_id'] : 0;
		if ($userId <= 0 || !($conn instanceof PDO)) {
			return [];
		}

		try {
			$stmt = $conn->prepare(
				"SELECT n.notification_id, n.title, n.message, n.is_read, n.created_at,
				        p.nickname, s.common_name
				   FROM notifications n
				   LEFT JOIN plants p ON n.plant_id = p.plant_id
				   LEFT JOIN plant_species s ON p.species_id = s.species_id
				  WHERE n.user_id = :user_id
				  ORDER BY n.created_at DESC
				  LIMIT 10"
			);
			$stmt->execute([':user_id' => $userId]);
			return $stmt->fetchAll(PDO::FETCH_ASSOC);
		} catch (Throwable $e) {
			return [];
		}
	}
}

if (!function_exists('ss_render_top_actions')) {
	function ss_render_top_actions($conn = null) {
		$notifications = ss_get_notifications($conn);
		$unreadCount = count(array_filter($notifications, function($notification) {
			return empty($notification['is_read']);
		}));
		?>
		<style>
			.ss-top-actions {
				position: relative;
				display: flex;
				align-items: center;
				gap: 8px;
			}

			.ss-icon-action {
				position: relative;
				width: 38px;
				height: 38px;
				border: 0;
				border-radius: 50%;
				background: transparent;
				color: var(--ss-primary, #012d1d);
				display: grid;
				place-items: center;
				text-decoration: none;
				cursor: pointer;
			}

			.ss-icon-action:hover,
			.ss-icon-action:focus-visible {
				background: var(--ss-surface-soft, rgba(206, 233, 211, 0.58));
				outline: none;
			}

			.ss-action-badge {
				position: absolute;
				top: 6px;
				right: 6px;
				min-width: 15px;
				height: 15px;
				border-radius: 999px;
				background: #c83c3c;
				color: #fff;
				border: 2px solid var(--ss-bg, #fcf9f8);
				display: grid;
				place-items: center;
				font-size: 8px;
				font-weight: 800;
				line-height: 1;
			}

			.ss-notification-panel {
				position: absolute;
				top: calc(100% + 10px);
				right: 0;
				z-index: 90;
				width: min(330px, calc(100vw - 28px));
				max-height: 430px;
				overflow-y: auto;
				background: var(--ss-surface, #fff);
				border: 1px solid var(--ss-line, #d5dbd4);
				border-radius: 12px;
				box-shadow: 0 20px 50px var(--ss-shadow, rgba(1, 45, 29, 0.2));
				padding: 12px;
				display: none;
				text-align: left;
			}

			.ss-notification-panel.open {
				display: block;
			}

			.ss-notification-head {
				display: flex;
				align-items: center;
				justify-content: space-between;
				padding: 4px 4px 10px;
				color: var(--ss-primary, #012d1d);
				font-size: 14px;
				font-weight: 800;
			}

			.ss-notification-count {
				color: var(--ss-muted, #626b64);
				font-size: 11px;
				font-weight: 700;
			}

			.ss-notification-list {
				display: grid;
				gap: 8px;
			}

			.ss-notification-item {
				display: grid;
				grid-template-columns: 32px 1fr;
				gap: 10px;
				padding: 11px;
				border: 1px solid var(--ss-line, #e2e7e1);
				border-radius: 9px;
				background: var(--ss-bg, #fcf9f8);
				color: var(--ss-text, #1d2f27);
			}

			.ss-notification-item.unread {
				background: var(--ss-surface-soft, #f0faef);
			}

			.ss-notification-dot {
				width: 32px;
				height: 32px;
				border-radius: 50%;
				background: var(--ss-accent, #cee9d3);
				color: var(--ss-primary, #012d1d);
				display: grid;
				place-items: center;
			}

			.ss-notification-title {
				display: block;
				color: var(--ss-primary, #012d1d);
				font-size: 13px;
				line-height: 1.2;
				font-weight: 800;
			}

			.ss-notification-message {
				margin-top: 3px;
				color: var(--ss-text-soft, #414844);
				font-size: 12px;
				line-height: 1.35;
			}

			.ss-notification-time {
				display: block;
				margin-top: 6px;
				color: var(--ss-muted, #626b64);
				font-size: 10px;
				font-weight: 800;
				text-transform: uppercase;
				letter-spacing: 0.5px;
			}

			.ss-notification-empty {
				padding: 24px 10px;
				color: var(--ss-muted, #626b64);
				text-align: center;
				font-size: 13px;
				line-height: 1.35;
			}
		</style>
		<div class="ss-top-actions">
			<div class="ss-notification-menu">
				<button class="ss-icon-action" type="button" aria-label="Notifications" data-ss-i18n-aria="notifications" aria-expanded="false" onclick="ssToggleNotifications(this)">
					<span class="material-symbols-outlined">notifications</span>
					<?php if ($unreadCount > 0): ?>
						<span class="ss-action-badge"><?php echo $unreadCount > 9 ? '9+' : (int) $unreadCount; ?></span>
					<?php endif; ?>
				</button>
				<section class="ss-notification-panel" aria-label="Notifications" data-ss-i18n-aria="notifications">
					<div class="ss-notification-head">
						<span data-ss-i18n="notifications">Notifications</span>
						<span class="ss-notification-count" data-ss-i18n-count="recent" data-count="<?php echo count($notifications); ?>"><?php echo count($notifications); ?> recent</span>
					</div>
					<?php if (empty($notifications)): ?>
						<div class="ss-notification-empty" data-ss-i18n="noNotifications">No notifications yet.</div>
					<?php else: ?>
						<div class="ss-notification-list">
							<?php foreach ($notifications as $notification): ?>
								<article class="ss-notification-item <?php echo empty($notification['is_read']) ? 'unread' : ''; ?>">
									<span class="ss-notification-dot"><span class="material-symbols-outlined">eco</span></span>
									<span>
										<strong class="ss-notification-title"><?php echo ss_e($notification['title']); ?></strong>
										<span class="ss-notification-message"><?php echo ss_e($notification['message']); ?></span>
										<span class="ss-notification-time"><?php echo ss_e(ss_notification_time($notification['created_at'])); ?></span>
									</span>
								</article>
							<?php endforeach; ?>
						</div>
					<?php endif; ?>
				</section>
			</div>
			<a class="ss-icon-action" href="settings.php" aria-label="Settings" title="Settings" data-ss-i18n-aria="settings" data-ss-i18n-title="settings">
				<span class="material-symbols-outlined">settings</span>
			</a>
			<a class="ss-icon-action" href="logout.php" aria-label="Logout" title="Logout" data-ss-i18n-aria="logout" data-ss-i18n-title="logout">
				<span class="material-symbols-outlined">logout</span>
			</a>
		</div>
		<script>
			function ssToggleNotifications(button) {
				const panel = button.closest('.ss-notification-menu').querySelector('.ss-notification-panel');
				const isOpen = panel.classList.toggle('open');
				button.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
			}

			document.addEventListener('click', function(event) {
				document.querySelectorAll('.ss-notification-menu').forEach(function(menu) {
					if (!menu.contains(event.target)) {
						const panel = menu.querySelector('.ss-notification-panel');
						const button = menu.querySelector('.ss-icon-action');
						panel.classList.remove('open');
						button.setAttribute('aria-expanded', 'false');
					}
				});
			});
		</script>
		<?php
	}
}
?>
