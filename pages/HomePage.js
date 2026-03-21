exports.HomePage = class HomePage {

    constructor(page) {
        this.page = page;
        this.productList = '//div[@class="card-block"]//h4//a';
        this.addToCartBtn = '//a[text()="Add to cart"]';
        this.Cart = '#cartur';
    };

    async addproducts(productName) {
        const productLists = await this.page.$$(this.productList);
        for (const product of productLists) {
            if (productName === await product.textContent()) {
                await product.click();
                break;
            };
        };
        await this.page.on('dailog', async dialog => {
            if (dialog.message().includes('product added')) {
                await dialog.accept();
            }
        });

        await this.page.locator(this.addToCartBtn).click();
    };

    async goToCart() {
        await this.page.locator(this.Cart).click();
    }
};