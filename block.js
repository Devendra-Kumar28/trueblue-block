const el = wp.element.createElement;
const { registerBlockType } = wp.blocks;
const { RichText, MediaUpload, MediaUploadCheck, InspectorControls } = wp.blockEditor;
const { Button, PanelBody } = wp.components;

registerBlockType('my-plugin/trueblue-block', {
    edit: (props) => {
        const { attributes, setAttributes } = props;

        const onSelectImage = (media) => setAttributes({ imageURL: media.url });

        return el("div", { className: "trueblue-block-editor" },

            el("div", {
                style: {
                    display: "flex",
                    alignItems: "center",
                    gap: "16px"
                }
            },

                // Image Inputs
                attributes.imageURL &&
                el("img", {
                    src: attributes.imageURL,
                    style: { width: "80px", height: "auto" }
                }),

                // Text Inputs
                el("div", {},
                    el(RichText, {
                        tagName: "h2",
                        value: attributes.title,
                        onChange: (title) => setAttributes({ title }),
                        placeholder: "Enter title..."
                    }),

                    el(RichText, {
                        tagName: "p",
                        value: attributes.description,
                        onChange: (description) => setAttributes({ description }),
                        placeholder: "Enter description..."
                    })
                )
            ),

            // Inspector Control settings for Image Upload
            el(InspectorControls, {},
                el(PanelBody, { title: "Image Settings" },
                    el(MediaUploadCheck, {},
                        el(MediaUpload, {
                            onSelect: onSelectImage,
                            allowedTypes: ['image'],
                            render: ({ open }) =>
                                el(Button, { onClick: open },
                                    attributes.imageURL ? "Change Image" : "Upload Image"
                                )
                        })
                    )
                )
            )
        );
    },

    save: ({ attributes }) => {
        return el(
            'div',
            {
                className: 'trueblue-block fade-in-on-scroll',
                style: {
                    display: 'flex',
                    alignItems: 'center',
                    gap: '16px'
                }
            },

            attributes.imageURL &&
            el("img", {
                src: attributes.imageURL,
                className: "logo",
                style: { width: "80px", height: "auto" }
            }),

            el(
                "div",
                { style: { display: "flex", flexDirection: "column" } },
                el(RichText.Content, { tagName: "h2", value: attributes.title }),
                el(RichText.Content, { tagName: "p", value: attributes.description })
            )
        );
    }
});
