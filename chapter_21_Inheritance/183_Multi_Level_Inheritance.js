//GrandFather > Father > son
//BasePage > AuthPage > AdminPage

class BasePage{
    open(name){
        console.log("[Open]",name)
    }
}

class AuthPage extends BasePage{
    login(user){
        console.log("[Login]",user)
    }
}

class AdminPage extends AuthPage{
    manageUsers(){
        console.log("[Admin] Manage Users")
    }
}

const admin=new AdminPage()
admin.open("Chrome")
admin.login("Admin")
admin.manageUsers()