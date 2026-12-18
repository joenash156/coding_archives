import qrcode
from PIL import Image

link = "https://fashionhub.my-style.in"

# Create QR code with some styling options
qr = qrcode.QRCode(
    version=1,
    error_correction=qrcode.constants.ERROR_CORRECT_H,
    box_size=10,
    border=4,
)
qr.add_data(link)
qr.make(fit=True)

# Create an image from the QR Code
img = qr.make_image(fill_color="black", back_color="white")

# Save the image
img.save("fashionhub_qr.png")
print("QR code generated and saved as 'fashionhub_qr.png'")

# Display the QR code
img.show()  # This will open the image in your default image viewer