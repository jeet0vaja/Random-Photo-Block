<?php
/**
 * Render callback for the Polaroid Generator dynamic block.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-metadata/#render
 */

$photos = isset( $attributes['photos'] ) ? (int) $attributes['photos'] : 1;
$title = isset( $attributes['title'] ) ? $attributes['title'] : 'My Galery';
?>

<section <?php echo wp_kses_data( get_block_wrapper_attributes() ); ?>>
	<h2><?php echo esc_html( $title ); ?></h2>
	<div class="polaroi-generator">
		<?php for ( $i = 1; $i <= $photos; $i++ ) : ?>
			<div class="polaroid">
				<img
					src="<?php echo esc_url( add_query_arg( 'random', $i, 'https://picsum.photos/200/150' ) ); ?>"
					width="200"
					height="150"
					loading="lazy"
					alt="<?php esc_attr_e( 'Random image from picsum.photos', 'polaroi-generator' ); ?>"
				/>
			</div>
		<?php endfor; ?>
	</div>
</section>
