import fitz

doc = fitz.open("pdf/son 15 vat.pdf")
print("Total pages:", len(doc))

chars_per_page = []
for i in range(len(doc)):
    text = doc[i].get_text()
    if len(text) > 0:
        chars_per_page.append((i+1, len(text)))

print("Pages with text:", chars_per_page)
