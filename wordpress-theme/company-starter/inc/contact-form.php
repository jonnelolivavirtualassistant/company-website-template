<?php
/**
 * Contact form: [company_contact_form services="A|B|C"]
 *
 * Sends each message to the site's Administration Email Address (Settings > General).
 * For reliable delivery, install an SMTP plugin such as "WP Mail SMTP".
 *
 * @package Company_Starter
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Render the form.
 */
function company_starter_contact_form( $atts ) {
	$atts = shortcode_atts(
		array( 'services' => 'Brand strategy|Product design|Web development|Something else' ),
		$atts,
		'company_contact_form'
	);
	$services = array_filter( array_map( 'trim', explode( '|', $atts['services'] ) ) );

	$status   = isset( $_GET['cs_contact'] ) ? sanitize_key( wp_unslash( $_GET['cs_contact'] ) ) : ''; // phpcs:ignore WordPress.Security.NonceVerification.Recommended
	$messages = array(
		'sent'    => array( 'is-success', __( "Thanks, your message is on its way. We'll reply within one business day.", 'company-starter' ) ),
		'invalid' => array( 'is-error', __( 'Please fill in your name, a valid email address and a message.', 'company-starter' ) ),
		'error'   => array( 'is-error', __( "Sorry, the message didn't send. Please email us directly.", 'company-starter' ) ),
		'wait'    => array( 'is-error', __( 'Please wait a minute before sending another message.', 'company-starter' ) ),
	);

	ob_start();
	?>
	<form class="cs-form" method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>">
		<input type="hidden" name="action" value="company_starter_contact">
		<?php wp_nonce_field( 'company_starter_contact', 'cs_nonce' ); ?>
		<input type="hidden" name="cs_return" value="<?php echo esc_url( get_permalink() ?: home_url( '/' ) ); ?>">
		<p class="cs-hp" aria-hidden="true"><label>Leave this empty <input type="text" name="cs_website" tabindex="-1" autocomplete="off"></label></p>

		<?php if ( isset( $messages[ $status ] ) ) : ?>
			<p class="cs-form-status <?php echo esc_attr( $messages[ $status ][0] ); ?>" role="status" tabindex="-1"><?php echo esc_html( $messages[ $status ][1] ); ?></p>
		<?php endif; ?>

		<div class="cs-form-row">
			<div class="cs-field">
				<label for="cs-name"><?php esc_html_e( 'Full name', 'company-starter' ); ?></label>
				<input id="cs-name" name="cs_name" type="text" required autocomplete="name" maxlength="120" data-error="cs-name-error">
				<p id="cs-name-error" class="cs-error"><?php esc_html_e( 'Please enter your name.', 'company-starter' ); ?></p>
			</div>
			<div class="cs-field">
				<label for="cs-email"><?php esc_html_e( 'Work email', 'company-starter' ); ?></label>
				<input id="cs-email" name="cs_email" type="email" required autocomplete="email" maxlength="200" data-error="cs-email-error">
				<p id="cs-email-error" class="cs-error"><?php esc_html_e( 'Enter an email in the format you@company.com.', 'company-starter' ); ?></p>
			</div>
		</div>
		<div class="cs-form-row">
			<div class="cs-field">
				<label for="cs-company"><?php esc_html_e( 'Company', 'company-starter' ); ?> <span class="cs-opt"><?php esc_html_e( '(optional)', 'company-starter' ); ?></span></label>
				<input id="cs-company" name="cs_company" type="text" autocomplete="organization" maxlength="120">
			</div>
			<?php if ( $services ) : ?>
			<div class="cs-field">
				<label for="cs-service"><?php esc_html_e( "I'm interested in", 'company-starter' ); ?></label>
				<select id="cs-service" name="cs_service" required data-error="cs-service-error">
					<option value=""><?php esc_html_e( 'Choose one', 'company-starter' ); ?></option>
					<?php foreach ( $services as $service ) : ?>
						<option><?php echo esc_html( $service ); ?></option>
					<?php endforeach; ?>
				</select>
				<p id="cs-service-error" class="cs-error"><?php esc_html_e( 'Please choose one.', 'company-starter' ); ?></p>
			</div>
			<?php endif; ?>
		</div>
		<div class="cs-field">
			<label for="cs-message"><?php esc_html_e( 'Tell us about your project', 'company-starter' ); ?></label>
			<textarea id="cs-message" name="cs_message" required minlength="10" maxlength="5000" data-error="cs-message-error"></textarea>
			<p id="cs-message-error" class="cs-error"><?php esc_html_e( 'Please write at least 10 characters.', 'company-starter' ); ?></p>
		</div>
		<div class="cs-form-foot">
			<p><?php esc_html_e( 'We only use your details to reply.', 'company-starter' ); ?></p>
			<button class="cs-submit wp-element-button" type="submit"><?php esc_html_e( 'Send message', 'company-starter' ); ?></button>
		</div>
	</form>
	<?php
	return ob_get_clean();
}
add_shortcode( 'company_contact_form', 'company_starter_contact_form' );

/**
 * Handle a submission, then send the visitor back to the form with a status.
 */
function company_starter_handle_contact() {
	$return = isset( $_POST['cs_return'] ) ? esc_url_raw( wp_unslash( $_POST['cs_return'] ) ) : home_url( '/' );
	$return = wp_validate_redirect( $return, home_url( '/' ) );
	$back   = static function ( $status ) use ( $return ) {
		wp_safe_redirect( add_query_arg( 'cs_contact', $status, $return ) . '#contact' );
		exit;
	};

	if ( ! isset( $_POST['cs_nonce'] ) || ! wp_verify_nonce( sanitize_text_field( wp_unslash( $_POST['cs_nonce'] ) ), 'company_starter_contact' ) ) {
		$back( 'error' );
	}

	// Bots fill the hidden field; pretend it worked.
	if ( ! empty( $_POST['cs_website'] ) ) {
		$back( 'sent' );
	}

	// One message per minute per visitor.
	$ip_key = 'cs_contact_' . md5( isset( $_SERVER['REMOTE_ADDR'] ) ? sanitize_text_field( wp_unslash( $_SERVER['REMOTE_ADDR'] ) ) : '' );
	if ( get_transient( $ip_key ) ) {
		$back( 'wait' );
	}

	$name    = isset( $_POST['cs_name'] ) ? sanitize_text_field( wp_unslash( $_POST['cs_name'] ) ) : '';
	$email   = isset( $_POST['cs_email'] ) ? sanitize_email( wp_unslash( $_POST['cs_email'] ) ) : '';
	$company = isset( $_POST['cs_company'] ) ? sanitize_text_field( wp_unslash( $_POST['cs_company'] ) ) : '';
	$service = isset( $_POST['cs_service'] ) ? sanitize_text_field( wp_unslash( $_POST['cs_service'] ) ) : '';
	$message = isset( $_POST['cs_message'] ) ? sanitize_textarea_field( wp_unslash( $_POST['cs_message'] ) ) : '';

	if ( '' === $name || ! is_email( $email ) || strlen( $message ) < 10 ) {
		$back( 'invalid' );
	}

	$to      = apply_filters( 'company_starter_contact_recipient', get_option( 'admin_email' ) );
	$subject = sprintf( '[%s] New enquiry from %s', wp_specialchars_decode( get_bloginfo( 'name' ), ENT_QUOTES ), $name );
	$body    = implode(
		"\n",
		array(
			'Name: ' . $name,
			'Email: ' . $email,
			'Company: ' . ( $company ? $company : '-' ),
			'Interested in: ' . ( $service ? $service : '-' ),
			'',
			$message,
			'',
			'Sent from ' . $return,
		)
	);
	$headers = array( 'Reply-To: ' . $name . ' <' . $email . '>' );

	if ( wp_mail( $to, $subject, $body, $headers ) ) {
		set_transient( $ip_key, 1, MINUTE_IN_SECONDS );
		$back( 'sent' );
	}
	$back( 'error' );
}
add_action( 'admin_post_nopriv_company_starter_contact', 'company_starter_handle_contact' );
add_action( 'admin_post_company_starter_contact', 'company_starter_handle_contact' );
