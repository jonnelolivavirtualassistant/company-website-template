<?php
/**
 * Company Starter theme functions.
 *
 * Most editing happens in the WordPress admin (Appearance > Editor and the page editor).
 * You should not need to change this file.
 *
 * @package Company_Starter
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'COMPANY_STARTER_VERSION', '1.0.0' );

require_once get_theme_file_path( 'inc/contact-form.php' );

/**
 * Google Fonts used by the theme. Swap the families here if you change fonts in theme.json.
 */
function company_starter_fonts_url() {
	return 'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=Instrument+Sans:wght@400;500;600&display=swap';
}

/**
 * Theme supports and editor styles.
 */
function company_starter_setup() {
	add_theme_support( 'wp-block-styles' );
	add_theme_support( 'editor-styles' );
	add_editor_style( array( company_starter_fonts_url(), 'assets/css/site.css' ) );
}
add_action( 'after_setup_theme', 'company_starter_setup' );

/**
 * Front-end styles and scripts.
 */
function company_starter_assets() {
	$css = get_theme_file_path( 'assets/css/site.css' );
	$js  = get_theme_file_path( 'assets/js/site.js' );

	wp_enqueue_style( 'company-starter-fonts', company_starter_fonts_url(), array(), null );
	wp_enqueue_style( 'company-starter', get_theme_file_uri( 'assets/css/site.css' ), array(), (string) filemtime( $css ) );
	wp_enqueue_script(
		'company-starter',
		get_theme_file_uri( 'assets/js/site.js' ),
		array(),
		(string) filemtime( $js ),
		array( 'strategy' => 'defer', 'in_footer' => true )
	);
}
add_action( 'wp_enqueue_scripts', 'company_starter_assets' );

/**
 * Preconnect to Google Fonts.
 */
function company_starter_resource_hints( $urls, $relation ) {
	if ( 'preconnect' === $relation ) {
		$urls[] = 'https://fonts.googleapis.com';
		$urls[] = array( 'href' => 'https://fonts.gstatic.com', 'crossorigin' );
	}
	return $urls;
}
add_filter( 'wp_resource_hints', 'company_starter_resource_hints', 10, 2 );

/**
 * Pattern category so all sections are grouped in the inserter.
 */
function company_starter_pattern_category() {
	register_block_pattern_category(
		'company-starter',
		array( 'label' => __( 'Company sections', 'company-starter' ) )
	);
}
add_action( 'init', 'company_starter_pattern_category' );

/**
 * Small shortcodes used in the footer: [company_year] and [company_name].
 */
add_shortcode( 'company_year', static fn() => esc_html( wp_date( 'Y' ) ) );
add_shortcode( 'company_name', static fn() => esc_html( get_bloginfo( 'name' ) ) );

/**
 * On first activation, create a "Home" page filled with every section and make it the front page.
 * Runs only if the site is still showing latest posts on the front page, so it never overwrites a
 * front page you already set up.
 */
function company_starter_create_home_page() {
	if ( 'page' === get_option( 'show_on_front' ) && get_option( 'page_on_front' ) ) {
		return;
	}

	$slugs = array( 'hero', 'clients', 'services', 'about', 'process', 'work', 'testimonials', 'pricing', 'faq', 'cta', 'contact' );
	$registry = WP_Block_Patterns_Registry::get_instance();
	$content  = '';
	foreach ( $slugs as $slug ) {
		$pattern = $registry->get_registered( 'company-starter/' . $slug );
		if ( $pattern ) {
			$content .= $pattern['content'] . "\n\n";
		}
	}
	if ( '' === $content ) {
		return;
	}

	$page_id = wp_insert_post(
		array(
			'post_title'    => __( 'Home', 'company-starter' ),
			'post_content'  => $content,
			'post_status'   => 'publish',
			'post_type'     => 'page',
			'page_template' => 'page-no-title',
		)
	);

	if ( $page_id && ! is_wp_error( $page_id ) ) {
		update_option( 'show_on_front', 'page' );
		update_option( 'page_on_front', $page_id );
	}
}

/**
 * Run the one-time setup the first time an admin opens the dashboard with this theme active.
 * (Some hosts activate themes without firing after_switch_theme, so this doesn't rely on it.)
 */
function company_starter_maybe_create_home() {
	if ( get_option( 'company_starter_setup_done' ) || ! current_user_can( 'edit_pages' ) ) {
		return;
	}
	update_option( 'company_starter_setup_done', 1 );
	company_starter_create_home_page();
}
add_action( 'admin_init', 'company_starter_maybe_create_home' );
