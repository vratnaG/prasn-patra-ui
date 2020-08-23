import uuid from 'uuid/v4';
export var UserService = (function () {
    var instance;
 
    function createInstance() {
        var userId = localStorage.getItem('pp-id');
        if (!userId){
            userId = uuid();
            localStorage.setItem('pp-id', userId);
            console.log("created user");
        }  
        return userId;
    }
 
    return {
        getUserId: function () {
            if (!instance) {
                instance = createInstance();
                console.log("created instance");
            }
            return instance.ppId;
        }
    };
})();
