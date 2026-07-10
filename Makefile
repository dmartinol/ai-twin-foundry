.PHONY: install build serve start clean

install:
	cd website && npm install

build:
	cd website && npm run build

serve: build
	cd website && npm run serve

start:
	cd website && npm run start

clean:
	cd website && npm run clear
	rm -rf website/build
