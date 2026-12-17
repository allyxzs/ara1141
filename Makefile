.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara1141 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara1141 demo

grafico:
	./bin/ara1141 grafico > assets/grafico.svg

serve:
	./bin/ara1141 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara1141 grafico > /tmp/ara1141-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1141-grafico-check.svg
	./bin/ara1141 demo > /dev/null
	./bin/ara1141 guide exemplo/situacoes.json > /dev/null
	./bin/ara1141 guia exemplo/situacoes.json --lang pt > /dev/null

clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
