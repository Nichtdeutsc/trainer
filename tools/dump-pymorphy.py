"""Запасной источник словаря: выгружает словарь OpenCorpora из пакета pymorphy3-dicts-ru
в тот же текстовый формат, что и dict.opcorpora.txt (его понимает tools/build-dict.mjs).

Нужен, когда сайт opencorpora.org недоступен.
Запуск: pip install pymorphy3 pymorphy3-dicts-ru && python tools/dump-pymorphy.py dict.opcorpora.txt
"""
import sys
from collections import defaultdict

import pymorphy3

out_path = sys.argv[1] if len(sys.argv) > 1 else "dict.opcorpora.txt"
morph = pymorphy3.MorphAnalyzer(lang="ru")

# Слова одной леммы: одинаковая начальная форма и одна парадигма.
lemmas = defaultdict(list)
count = 0
for item in morph.dictionary.iter_known_words():
    word, tag, normal_form, para_id = item[0], item[1], item[2], item[3]
    lemmas[(normal_form, para_id)].append((word, str(tag)))
    count += 1

with open(out_path, "w", encoding="utf-8") as f:
    for n, forms in enumerate(lemmas.values(), 1):
        f.write(f"{n}\n")
        for word, tag in forms:
            f.write(f"{word.upper()}\t{tag}\n")
        f.write("\n")

print(f"Выгружено {count} форм, {len(lemmas)} лемм → {out_path}")
