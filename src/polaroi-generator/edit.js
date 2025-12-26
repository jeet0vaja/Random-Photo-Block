import { __ } from "@wordpress/i18n";
import { useBlockProps, InspectorControls } from "@wordpress/block-editor";
import { panelBody, RangeControl, TextControl } from "@wordpress/components";
import "./editor.scss";

const renderPhotos = (count) => {
	const photosArray = [];

	for (let i = 0; i < count; i++) {
		photosArray.push(
			<div className="polaroid" key={i}>
				<img
					src={`https://picsum.photos/200/150.webp?random=${i}`}
					width="200"
					height="150"
					loading="lazy"
					alt=""
				/>
			</div>,
		);
	}

	return photosArray;
};

export default function Edit({ attributes, setAttributes }) {
	const { photos, title } = attributes;
	return (
		<section {...useBlockProps()}>
			<h2 className="polaroi-title">{title}</h2>
			<div className="polaroi-generator"> {renderPhotos(photos)} </div>
			<InspectorControls>
				<panelBody title={__("Photos", "polaroi-generator")}>
					<RangeControl
						label={__("Number of photos", "polaroi-generator")}
						value={photos}
						onChange={(photos) => setAttributes({ photos })}
						min={1}
						max={10}
					/>
					<TextControl
						label={__("Title", "polaroi-generator")}
						value={title}						
						onChange={(title) => setAttributes({ title })}
					/>
				</panelBody>
			</InspectorControls>
		</section>
	);
}