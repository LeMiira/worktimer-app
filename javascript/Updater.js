// _Updater.js
Updater = function() {
    var _ = {
        /**
         * Don't change these directly!
         * Instead, use Updater.init("http://your.web.site/path/to/version.xml");
         */
        url     : false,
        updater : false
    };
    function error(e) {
        air.trace(e); // handle this error as necessary for your app
    }
    function checkComplete(e) {
        if (e.available) {
            /**
             * The application is now updating, notify other components here if necessary.
             */
        } else {
            MyApp.start(); // call your application entry point
        }
    }
    return {
        init  : function(ns, url) {
            _.url = (typeof url == "string") ? url : false;
            _.updater = (_.url) ? new runtime.air.update.ApplicationUpdater() : false;
            this.check();
        },
        check : function() {
            if (_.updater) {
                _.updater.delay = 1; // how many days between checks, can be a fraction
                _.updater.updateURL = _.url;
                assignHandler(runtime.air.update.events.UpdateEvent.INITIALIZED, function() {
                    _.updater.checkNow(); // have to call the first check manually
                });
                assignHandler(runtime.flash.events.ErrorEvent.ERROR, error);
                assignHandler(runtime.air.update.events.DownloadErrorEvent.DOWNLOAD_ERROR, error);
                assignHandler(runtime.air.update.events.StatusUpdateErrorEvent.UPDATE_ERROR, error);
                assignHandler(runtime.air.update.events.StatusUpdateEvent.UPDATE_STATUS, checkComplete);
                _.updater.initialize();
            }
        }
    };
}();