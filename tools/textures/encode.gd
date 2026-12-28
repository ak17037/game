# Run by encode.mjs. Godot carries the Basis Universal encoder; what it makes is a
# complete KTX2 file behind a short header of its own.
extends SceneTree

func _init():
	var args := OS.get_cmdline_user_args()
	var img := Image.load_from_file(args[0])
	img.convert(Image.FORMAT_RGBA8)
	img.generate_mipmaps()
	var t := PortableCompressedTexture2D.new()
	t.keep_compressed_buffer = true
	t.set_basisu_compressor_params(int(args[3]), float(args[4]))
	t.create_from_image(img, PortableCompressedTexture2D.COMPRESSION_MODE_BASIS_UNIVERSAL, false, 1.0)
	var d: PackedByteArray = t.get("_data")
	var f := FileAccess.open(args[1], FileAccess.WRITE)
	f.store_buffer(d.slice(24))
	f.close()
	quit()
