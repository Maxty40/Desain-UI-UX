<?php
if ($_SERVER["REQUEST_METHOD"] == "POST" && isset($_POST['submit'])) 
    {
    $title = htmlspecialchars($_POST['title']);
    $description = htmlspecialchars($_POST['description']);
    $account = htmlspecialchars($_POST['account']);
    $bank = htmlspecialchars($_POST['bank']);
    $account_holder = htmlspecialchars($_POST['account-holder']);
    $phone_number = htmlspecialchars($_POST['phone-area']);
    $email_address = htmlspecialchars($_POST['email-area']);
    $payment_type = htmlspecialchars($_POST['payment']);
    $price = htmlspecialchars($_POST['price']);
?>
    <!DOCTYPE html>
    <html>
        <head>
            <title>Order Product Summary</title>
            <link rel="stylesheet" href="assets/css/output.css">
            <div id="navigation-output">
                <a href="#">Home</a>|
                <a href="#">Register</a>|
                <a href="#">Policy</a>|
                <a href="#">About</a>
            </div>
        </head>
        <body>
            <div id="product-picture">
                <p>Product Image</p>
            </div>
            <fieldset class="order-output">
                <div class="form-row">
                    <label><span>Title Here : </span></label> <?= $title ?></label>
                </div>
                <div class="form-row">
                    <label><span>Desription : </span></label> <?= $description ?>
                </div>
                <div class="form-row">
                    <label><span>Price : </span></label> <?= $price?>
                </div>
                <div class="form-row">
                    <label><span>Pay to : </span></label> <?= $bank ?>
                </div>
                <div class="form-row">
                    <label><span>Payment Type : </span></label> <?= $payment_type ?>
                </div>
                <div class="form-row">
                    <label><span>Account Holder : </span></label> <?= $account_holder ?>
                </div>
                <div class="form-row">
                    <label><span>Account No. : </span></label> <?= $account ?>
                </div>
                <div class="form-row">
                    <label><span>Send to Mobile Phone : </span></label> <?= $phone_number ?>
                </div>
                <div class="form-row">
                    <label><span>Send to Email : </span></label> <?= $email_address ?>
                </div>
            </fieldset>
            <div id="pay-button">
                <button type="submit" name="submit" id="submit">Pay Using QuidLink</button>
        </body>
    </html>
<?php   
    } else {
    echo "<script>alert('Please fill the form first!');</script>";
    exit();
    }
?>