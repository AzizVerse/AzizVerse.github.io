"""Creates the four invented invoices used by the invoice demo. Run: python scripts/make-samples.py (needs PyMuPDF).
Company names are made up; SIREN, VAT and IBAN numbers start with zeros so they cannot belong to a real company."""
import os, fitz
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'public', 'invoice-demo')
REG, BOLD = fitz.Font('helv'), fitz.Font('hebo')

def siren(n):  # last digit makes the Luhn sum valid
    base = f'{n:08d}'
    for d in '0123456789':
        s = base + d
        if sum(sum(divmod(int(c) * (2 if i % 2 else 1), 10)) for i, c in enumerate(s)) % 10 == 0: return s
def vat(s): return f'FR{(12 + 3 * (int(s) % 97)) % 97:02d}{s}'
def iban(acc):
    b = f'0000000000{acc:011d}'; b += f'{97 - 3 * acc % 97:02d}'
    return f'FR{98 - int(b + "152700") % 97:02d}{b}'
def group(s): return ' '.join(s[i:i + 4] for i in range(0, len(s), 4))
def fr(x): return f'{x:,.2f}'.replace(',', ' ').replace('.', ',') + ' €'
def en(x): return f'€{x:,.2f}'

def make(file, style, name, address, number, date, due, ref, lines, ht, tva, ttc, english=False, show_vat=True):
    doc = fitz.open(); page = doc.new_page(width=595, height=842); m = en if english else fr
    ink, soft, tint = style['ink'], (.36, .36, .36), style['tint']
    w = {}
    def put(x, y, s, size=10, bold=False, color=(.1, .1, .1), right=False):
        f = BOLD if bold else REG
        if right: x -= f.text_length(s, size)
        w.setdefault(color, fitz.TextWriter(page.rect, color=color)).append((x, y), s, font=f, fontsize=size)
    L = (dict(inv='Invoice', no='Invoice number:', date='Invoice date:', due='Due date:', to='Bill to', desc='Description', qty='Qty', unit='Unit price', amt='Amount', ht='Subtotal', tva='VAT 20%', ttc='Total due', vat='VAT number:', note='Fictional document. All names and numbers are invented.') if english else
         dict(inv='Facture', no='Facture n° :', date='Date de facture :', due="Date d'échéance :", to='Facturé à', desc='Désignation', qty='Qté', unit='Prix unitaire HT', amt='Montant HT', ht='Total HT', tva='TVA 20 %', ttc='Total TTC', vat='N° TVA :', note='Document fictif. Tous les noms et numéros sont inventés.'))
    s = siren(ref); hx = style['head']
    if style['band']: page.draw_rect(fitz.Rect(0, 0, 595, 112), color=None, fill=ink)
    head = (1, 1, 1) if style['band'] else ink
    put(hx, 62, name, 20, True, head)
    put(hx, 82, address, 9.5, False, (.9, .9, .9) if style['band'] else soft)
    put(545, 62, L['inv'], 20, False, head, True)
    y = 150
    for label, value in ((L['no'], number), (L['date'], date), (L['due'], due)):
        if value: put(50, y, label, 10, False, soft); put(160, y, value, 10, True); y += 17
    if show_vat: put(50, y, L['vat'], 10, False, soft); put(160, y, vat(s), 10, True)
    put(350, 150, L['to'], 10, False, soft); put(350, 167, 'Cabinet Exemple', 10, True); put(350, 184, "10 rue de l'Exemple, 75000 Paris")
    y = 262; page.draw_rect(fitz.Rect(50, y - 17, 545, y + 9), color=None, fill=tint)
    put(60, y, L['desc'], 9.5, True, ink); put(355, y, L['qty'], 9.5, True, ink, True); put(445, y, L['unit'], 9.5, True, ink, True); put(535, y, L['amt'], 9.5, True, ink, True)
    for d, q, u in lines:
        y += 32; put(60, y, d); put(355, y, str(q), right=True); put(445, y, m(u), right=True); put(535, y, m(q * u), right=True)
        page.draw_line((50, y + 12), (545, y + 12), color=(.87, .87, .87), width=.6)
    y += 46
    for label, value in ((L['ht'], ht), (L['tva'], tva)): put(350, y, label, 10, False, soft); put(535, y, m(value), 10, right=True); y += 20
    page.draw_rect(fitz.Rect(340, y - 11, 545, y + 19), color=None, fill=tint)
    put(350, y + 8, L['ttc'], 12, True, ink); put(535, y + 8, m(ttc), 12, True, ink, True)
    put(50, 690, 'IBAN', 9.5, False, soft); put(50, 706, group(iban(ref)), 10.5, True)
    page.draw_line((50, 765), (545, 765), color=(.8, .8, .8), width=.6)
    put(50, 782, L['note'], 8.5, False, soft)
    for color, tw in w.items(): tw.write_text(page, color=color)
    doc.set_metadata({'title': f'{L["inv"]} {number}', 'author': 'Invoice demo, invented data'})
    doc.subset_fonts(); doc.save(os.path.join(OUT, file), garbage=4, deflate=True)

S = lambda ink, tint, band=False: dict(ink=ink, tint=tint, band=band, head=50)
make('lumenor.pdf', S((.12, .27, .22), (.91, .95, .92)), 'Atelier Lumenor', '4 allée Fictive, 69000 Lyon', 'F-2026-014', '01/12/2026', '31/12/2026', 1401,
     [('Conception de la plaquette', 2, 450), ('Mise en page', 1, 380), ('Préparation des fichiers', 1, 200)], 1480, 296, 1776)
make('kelvaro.pdf', S((.13, .2, .42), (.91, .93, .98), True), 'Transports Kelvaro', '18 quai Fictif, 44000 Nantes', 'TK-5520', '24/11/2026', '24/12/2026', 5520,
     [('Livraison Nantes - Paris', 2, 320), ('Manutention', 1, 275), ('Emballage', 1, 85)], 1000, 240, 1240)
make('oribel.pdf', S((.5, .2, .12), (.98, .93, .9)), 'Papeterie Oribel', '7 rue Fictive, 33000 Bordeaux', 'P-881', '20/10/2026', '19/11/2026', 881,
     [('Ramettes A4, carton de 5', 6, 27.5), ('Classeurs, lot de 10', 4, 25)], 265, 53, 318)
make('vandrelle.pdf', S((.1, .1, .1), (.93, .93, .93)), 'Studio Vandrelle', '2 Fictional Street, 59000 Lille', 'INV-207', '05/12/2026', None, 207,
     [('Website update', 4, 350), ('Product photos', 12, 50)], 2000, 400, 2400, english=True, show_vat=False)
