"""Renderiza a versão melhorada do Post 01 ("em primeiro lugar").
Uso: python3 render.py [audio_de_fundo] [saida.mp4]
"""
import subprocess, sys, math
from PIL import Image, ImageDraw, ImageFont

W, H, FPS = 1080, 1920, 30
F_BOLD = "/usr/share/fonts/opentype/inter/Inter-ExtraBold.otf"
F_SEMI = "/usr/share/fonts/opentype/inter/Inter-SemiBold.otf"
WHITE, YELLOW, GRAY, RED, GREEN = (255, 255, 255), (255, 196, 46), (170, 185, 210), (255, 92, 92), (80, 220, 140)

# Cada cena: (duração em s, selo opcional, linhas). Linha = lista de (texto, cor, tamanho, fonte).
def L(text, color=WHITE, size=92, font=F_BOLD):
    return (text, color, size, font)

SCENES = [
    (3.6, None, [[L("Você escreve")], [L("“em primeiro lugar”", YELLOW, 100)], [L("na redação e acha")], [L("que tá arrasando?")]]),
    (3.4, None, [[L("Pois é.", WHITE, 130)], [L("Um dos começos", GRAY, 76, F_SEMI)], [L("mais batidos do", GRAY, 76, F_SEMI), L("Enem.", RED, 76)]]),
    (4.2, None, [[L("O corretor lê isso", WHITE, 84)], [L("centenas de vezes por dia…", GRAY, 62, F_SEMI)], [L(" ", WHITE, 40)], [L("e a sua introdução", WHITE, 84)], [L("vira só", WHITE, 84), L("mais uma.", RED, 84)]]),
    (3.4, None, [[L("Quer um começo")], [L("que prende?", YELLOW, 110)]]),
    (3.0, None, [[L("Troca o clichê", WHITE, 88)], [L("por uma", WHITE, 88), L("tese direta.", YELLOW, 88)]]),
    (4.0, ("EVITE", RED), [[L("“Em primeiro lugar,", GRAY, 74, F_SEMI)], [L("é importante ressaltar…”", GRAY, 74, F_SEMI)]]),
    (5.6, ("FAÇA ASSIM", GREEN), [[L("“A evasão escolar", WHITE, 78)], [L("no Brasil revela", WHITE, 78)], [L("o fracasso das", YELLOW, 78)], [L("políticas de", YELLOW, 78)], [L("permanência.”", YELLOW, 78)]]),
    (3.2, None, [[L("Pronto.", WHITE, 130)], [L("Sem enrolação,", WHITE, 80)], [L("sem frase decorada.", WHITE, 80)]]),
    (3.4, None, [[L("Salva pra", WHITE, 92), L("não esquecer", YELLOW, 92)], [L(" ", WHITE, 40)], [L("Segue o ENEM1000", GRAY, 64, F_SEMI)], [L("para mais dicas de redação", GRAY, 54, F_SEMI)]]),
]

_fonts = {}
def font(path, size):
    k = (path, size)
    if k not in _fonts:
        _fonts[k] = ImageFont.truetype(path, size)
    return _fonts[k]

def make_bg():
    bg = Image.new("RGB", (W, H))
    px = bg.load()
    cx, cy = W / 2, H * 0.42
    for y in range(H):
        for x in range(0, W):
            d = math.hypot((x - cx) / W, (y - cy) / H * 0.8)
            t = max(0.0, 1 - d * 1.9)
            px[x, y] = (int(4 + 14 * t), int(10 + 40 * t), int(28 + 80 * t))
    return bg

def layout(lines):
    """Retorna lista de palavras com posição (x, y), fonte e cor."""
    words, gap = [], 26
    rows = []
    for line in lines:
        items = []
        for text, color, size, fpath in line:
            f = font(fpath, size)
            for wtxt in text.split(" "):
                if wtxt:
                    items.append((wtxt, color, f, size))
        lh = max((s for *_, s in items), default=40) * 1.22 if items else 40
        rows.append((items, lh))
    total = sum(lh for _, lh in rows)
    y = H * 0.46 - total / 2
    for items, lh in rows:
        space = [f.getlength(" ") for _, _, f, _ in items]
        widths = [f.getlength(t) for t, _, f, _ in items]
        lw = sum(widths) + sum(space[:-1])
        x = (W - lw) / 2
        for (t, c, f, s), w, sp in zip(items, widths, space):
            words.append(dict(t=t, c=c, f=f, x=x, y=y + (lh - s * 1.22) / 2))
            x += w + sp
        y += lh
    return words, y

def ease(t):
    t = min(max(t, 0), 1)
    return 1 - (1 - t) ** 3

def render(out_audio, out_path):
    bg = make_bg()
    total = sum(s[0] for s in SCENES)
    ff = subprocess.Popen([
        "ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
        *(["-i", out_audio] if out_audio else []),
        "-filter_complex" if out_audio else "-an",
        *([f"[1:a]atrim=0:{total},afade=t=in:d=0.3,afade=t=out:st={total-1.2}:d=1.2,volume=0.9[a]", "-map", "0:v", "-map", "[a]"] if out_audio else []),
        "-c:v", "libx264", "-preset", "medium", "-crf", "18", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k",
        "-movflags", "+faststart", out_path,
    ], stdin=subprocess.PIPE)
    per_word = 0.11
    for dur, badge, lines in SCENES:
        words, bottom = layout(lines)
        n = int(dur * FPS)
        for i in range(n):
            t = i / FPS
            z = 1.0 + 0.04 * (i / n)  # zoom lento
            bw, bh = int(W * z), int(H * z)
            frame = bg.resize((bw, bh)).crop(((bw - W) // 2, (bh - H) // 2, (bw - W) // 2 + W, (bh - H) // 2 + H))
            layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
            d = ImageDraw.Draw(layer)
            if badge:
                bt, bc = badge
                a = ease(t / 0.25)
                f = font(F_BOLD, 54)
                tw = f.getlength(bt)
                bx, by = (W - tw) / 2 - 40, words[0]["y"] - 150
                d.rounded_rectangle((bx, by, bx + tw + 80, by + 90), 45, fill=bc + (int(255 * a),))
                d.text((bx + 40, by + 14), bt, font=f, fill=(10, 20, 40, int(255 * a)))
            for k, w in enumerate(words):
                p = ease((t - 0.15 - k * per_word) / 0.22)
                if p <= 0:
                    continue
                d.text((w["x"], w["y"] + (1 - p) * 40), w["t"], font=w["f"], fill=w["c"] + (int(255 * p),))
            if badge and badge[1] == RED and t > 0.15 + len(words) * per_word + 0.3:
                p = ease((t - 0.15 - len(words) * per_word - 0.3) / 0.3)
                for w in words:
                    yy = w["y"] + w["f"].size * 0.62
                    x2 = w["x"] + w["f"].getlength(w["t"]) * p
                    d.line((w["x"], yy, x2, yy), fill=RED + (255,), width=7)
            frame.paste(layer, (0, 0), layer)
            # transição: fade de entrada/saída curto
            fade = min(1, i / 5, (n - i) / 5)
            if fade < 1:
                frame = Image.blend(Image.new("RGB", (W, H), (4, 10, 28)), frame, fade)
            ff.stdin.write(frame.tobytes())
    ff.stdin.close()
    ff.wait()

if __name__ == "__main__":
    render(sys.argv[1] if len(sys.argv) > 1 else None, sys.argv[2] if len(sys.argv) > 2 else "post01-melhorado.mp4")
