# Словарь

`ru.txt` собирается автоматически (GitHub Actions, workflow «Словарь OpenCorpora») из морфологического словаря проекта [OpenCorpora](https://opencorpora.org) скриптом `tools/build-dict.mjs`. Вручную этот файл не редактируется.

Исходные данные OpenCorpora распространяются по лицензии [Creative Commons Attribution-ShareAlike 3.0](https://creativecommons.org/licenses/by-sa/3.0/deed.ru), поэтому `ru.txt` распространяется на тех же условиях. Словарь OpenCorpora основан на словаре АОТ, а тот — на «Грамматическом словаре русского языка» А. А. Зализняка.

Формат описан в начале `tools/build-dict.mjs`: слово хранится как основа и номер парадигмы, а парадигма — это список окончаний с грамматическими тегами.
