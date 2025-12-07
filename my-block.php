<?php
/**
 * Plugin Name: TrueBlue Block
 * Description: A block containing title, description and image with animation.
 */

if (!defined('ABSPATH')) exit;

function trueblue_block_register() {

    // Editor JS (block.js)
    wp_register_script(
        'trueblue_block_editor',
        plugins_url('block.js', __FILE__),
        array('wp-blocks','wp-element','wp-editor','wp-components','wp-i18n','wp-block-editor'),
        filemtime(plugin_dir_path(__FILE__) . 'block.js')
    );

    // Frontend + Editor CSS (style.css)
    wp_register_style(
        'trueblue_block_style',
        plugins_url('style.css', __FILE__),
        array(),
        filemtime(plugin_dir_path(__FILE__) . 'style.css')
    );

    // Frontend animation script
    wp_register_script(
        'trueblue_frontend',
        plugins_url('frontend.js', __FILE__),
        array(),
        filemtime(plugin_dir_path(__FILE__) . 'frontend.js'),
        true
    );

    register_block_type(__DIR__, array(
        'editor_script' => 'trueblue_block_editor',
        'style'         => 'trueblue_block_style',
        'script'        => 'trueblue_frontend', // frontend animation
    ));
}
add_action('init', 'trueblue_block_register');
