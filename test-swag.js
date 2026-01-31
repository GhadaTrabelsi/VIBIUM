const { browser } = require('vibium');

async function runDemo() {
    console.log("--- Lancement du test Swag Labs ---");
    const vibe = await browser.launch({ headless: false });

    try {
        await vibe.go('https://www.saucedemo.com/');
        console.log("1. Page ouverte");

        // VERSION SÉCURISÉE : on attend de trouver, puis on agit
        const userField = await vibe.find('#user-name');
        await userField.type('standard_user');

       // const passField = await vibe.find('#password');
        //await passField.type('secret_sauce');
       const passField = await vibe.find('#password');
       await passField.type('secret_sauce');
        const loginBtn = await vibe.find('#login-button');
        await loginBtn.click();
        console.log("2. Connecté");

        // Ajouter au panier
        const backpackBtn = await vibe.find('[data-test="add-to-cart-sauce-labs-backpack"]');
        await backpackBtn.click();
        console.log("3. Article ajouté");

        // Délai de 1000ms
        await new Promise(r => setTimeout(r, 1000));

        // Créer nouvelle variable removeBtn
        const removeBtn = await vibe.find('[data-test="remove-sauce-labs-backpack"]');
        const removeText = await removeBtn.text();
        console.log(removeText === 'Remove' ? "Succès: Bouton Remove trouvé" : "Échec: Texte incorrect");

        // Vérifier le badge
        const badge = await vibe.find('.shopping_cart_badge');
        const count = await badge.text();
        console.log(count === '1' ? " Succès : Panier = 1" : " Échec");

        // Déconnexion
        const menuBtn = await vibe.find('#react-burger-menu-btn');
        await menuBtn.click();
        
        // Petite pause pour l'animation du menu
        await new Promise(r => setTimeout(r, 800)); 

        const logoutLink = await vibe.find('#logout_sidebar_link');
        await logoutLink.click();
        console.log("4. Déconnexion réussie");

    } catch (error) {
        console.error(" Erreur :", error.message);
    } finally {
        await vibe.quit();
        console.log("--- Test terminé ---");
    }
}

runDemo();
