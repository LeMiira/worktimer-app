var TaskTimersArray = new Array();

var TaskTimerEventsArray = new Array();
var TaskTimerClocksArray = new Array();

function LoadWorkTimer()
{	
	aEmail = ValidatedEmail();
	aKey = ValidatedKey();
	aUserID = ValidatedID();
	
	new Request.HTML({
		method: 'get',
		url: aCurrentServerPath + 'manage/api/index.php?c=projects/view/all',
		data: { 'action' : 'ProjectList', 'VarEml' : aEmail, 'VarKey' : aKey, 'UserID' : aUserID},
		onRequest: function() { 
			$('Message').style.display = 'block';
			$('Message').set('html', '<img class="Loading" src="../images/Loading.gif" alt="Loading Projects">'); 
		},
		onComplete: function(responseNode, responseObject, responseHTML) { 						
			if(responseHTML != false)
			{	
				$('Message').style.display = 'none';
				$('WorkTimerContent').set('html', responseHTML);
				
				$$('#ProjectList li').addEvent('click', function() {
					aSelectedProjectID = this.get('id').replace('Project_', '').toInt();
					LoadWorkTimerProject(aSelectedProjectID);
				});
				
				SetupAddProjectForm();
			}
		}
	}).send();
}

function LoadWorkTimerProject(aProjectID)
{	
	aEmail = ValidatedEmail();
	aKey = ValidatedKey();
	aUserID = ValidatedID();
		
	new Request.HTML({
			method: 'get',
			url: aCurrentServerPath + 'manage/api/index.php?c=tasks/view/single',
			data: { 'action' : 'TaskList', 'VarEml' : aEmail, 'VarKey' : aKey, 'UserID' : aUserID, 'ProjectID' : aProjectID},
			onRequest: function() { 
				$('Message').style.display = 'block';
				$('Message').set('html', '<img class="Loading" src="../images/Loading.gif" alt="Loading Task list...">'); 
			},
			onComplete: function(responseNode, responseObject, responseHTML) { 						
				if(responseHTML != false)
				{
					$('Message').style.display = 'none';		
					$('WorkTimerContent').set('html', responseHTML);
										
					RegisterStartTimers();
					RegisterStopTimers();
					
					SetupAddTaskForm();
					SetupTaskOptions(aProjectID);
					
					LoadProjectJS(aProjectID);
				}
			}
		}).send();
}

function LoadProjectJS(aProjectID)
{	

}

function SetupTaskOptions(aSelectedProjectID)
{
	aEmail = ValidatedEmail();
	aKey = ValidatedKey();
	aUserID = ValidatedID();
		
	$$('.TaskControl').each(function(aQuickTaskControlItem, index) {
		aQuickTaskControlItem.style.display = 'none';
	});
		
	$$('.TaskClicker').each(function(aTaskItem, index) {
		aTaskItem.addEvent('click', function(){
			aOptionControlID = 'TaskControl_' + this.get('id');
			
			$$('.TaskControl').each(function(aTaskControlItem, index) {
				
				aThisOnesId = aTaskControlItem.get('id');
								
				if (aThisOnesId == aOptionControlID)
				{					
					if ($(aOptionControlID).style.display == 'block')  $(aOptionControlID).style.display = 'none';
					else if ($(aOptionControlID).style.display == 'none') $(aOptionControlID).style.display = 'block';
				}
				else aTaskControlItem.style.display = 'none';				
			});	
		});
	});
	
	$$('.ConArchive').each(function(aTaskArchiveOption, index){
		aTaskArchiveOption.addEvent('click', function(){
			
			if (ArchiveTaskConfirmation() == true)
			{
				aTaskID = this.getParent().get('id').replace('TaskControl_', '');
			
				new Request.HTML({
					method: 'get',
					url: aCurrentServerPath + 'manage/api/index.php?c=tasks/archivetask/single',
					data: {	
							'VarEml' : aEmail, 
							'VarKey' : aKey, 
							'UserID' : aUserID,
							'TaskID' : aTaskID
						},
					onRequest: function() {
						// log("Archive task... " + aTaskID);
					},
					onComplete: function(responseNode, responseObject, responseHTML) {
						LoadWorkTimerProject(aSelectedProjectID);
					}
				}).send();
			}
		});
	});
	
	$$('.ConDelete').each(function(aTaskDeleteOption, index){
		aTaskDeleteOption.addEvent('click', function(){
			
			if (DeleteTaskConfirmation() == true) 
			{			
				aTaskID = this.getParent().get('id').replace('TaskControl_', '');
			
				new Request.HTML({
					method: 'get',
					url: aCurrentServerPath + 'manage/api/index.php?c=tasks/deletetask/single',
					data: {	
							'VarEml' : aEmail, 
							'VarKey' : aKey, 
							'UserID' : aUserID,
							'TaskID' : aTaskID
						},
					onRequest: function() {
						// log("Archive task... " + aTaskID);
					},
					onComplete: function(responseNode, responseObject, responseHTML) {
						log(responseHTML);
						LoadWorkTimerProject(aSelectedProjectID);
					}
				}).send();
			}
		});
	});
}

function SetupAddProjectForm()
{
	if ($('ProjectAddFormHolder'))
	{
		aEmail = ValidatedEmail();
		aKey = ValidatedKey();
		aUserID = ValidatedID();
		
		aAddProjectForm = '<form id="AddProjectForm" action="" method="get" accept-charset="utf-8">';
		
			aAddProjectForm += '<label for="ProjectTitle" style="margin-top:20px;">Project Title</label>';
			aAddProjectForm += '<input class="text" class="text" type="text" name="ProjectTitle" value="" id="ProjectTitle">';
			
			aAddProjectForm += '<label for="ProjectCategory">Category</label><br />';
			aAddProjectForm += '<span id="ProjectCatHolder"></span><br />';
			
			aAddProjectForm += '<label for="InitalHours">Initial Time</label>';
			aAddProjectForm += '<input class="text" class="text" type="text" name="InitalHours" value="00:00:00" id="InitalHours" />';
			
			aAddProjectForm += '<label for="ProjectRate">Custom Rate/Hour</label>';
			aAddProjectForm += '<input class="text" class="text" type="text" name="ProjectRate" value="0" id="ProjectRate" />';

			aAddProjectForm += '<p><input id="AddProjectSubmit" type="button" value="Add Project"></p>';
		aAddProjectForm += '</form>';
		
		$('ProjectAddFormHolder').set('html', aAddProjectForm);
		$('AddProjectForm').style.display = 'none';
		
		new Request.HTML({
			method: 'get',
			url: aCurrentServerPath + 'manage/api/index.php?c=categories/viewselect/all',
			data: {	'VarEml' : aEmail, 
					'VarKey' : aKey, 
					'UserID' : aUserID
				},
			onRequest: function() { 
				// log("send"); 
			},
			onComplete: function(responseNode, responseObject, responseHTML) {
				$('ProjectCatHolder').set('html', responseHTML);
			}
		}).send();
				
		$('AddProject').addEvent('click', function(){			
			if ($('AddProjectForm').style.display == 'none') $('AddProjectForm').style.display = 'block';
			else if ($('AddProjectForm').style.display == 'block') $('AddProjectForm').style.display = 'none';
		});
				
		$('AddProjectSubmit').addEvent('click', function(event){

			aProjectTitle = $('ProjectTitle').get('value');
			aInitalHours = $('InitalHours').get('value');
			aCustomRate = $('ProjectRate').get('value');
			aProjectCategory = $('ProjectCategory').get('value');
			
			new Request.HTML({
				method: 'get',
				url: aCurrentServerPath + 'manage/api/index.php?c=projects/addproject/single',
				data: { 'action' : 'AddProject',
				 		'VarEml' : aEmail, 
						'VarKey' : aKey, 
						'UserID' : aUserID,
						'ProjectTitle' : aProjectTitle,
						'InitalHours' : aInitalHours,
						'CustomRate' : aCustomRate,
						'ProjectCategory' : aProjectCategory
					},
				onRequest: function() { 
					// log("send"); 
				},
				onComplete: function(responseNode, responseObject, responseHTML) {
					LoadWorkTimer();
				}
			}).send();
		});
	}
}

function SetupAddTaskForm()
{
	if ($('TaskAddFormHolder'))
	{
		aAddTaskForm = '<form id="AddTaskForm" action="" method="get" accept-charset="utf-8">';
		
			aAddTaskForm += '<label for="TaskTitle" style="margin-top:20px;">Task Title</label>';
			aAddTaskForm += '<input class="text" class="text" type="text" name="TaskTitle" value="" id="TaskTitle">';
			
			aAddTaskForm += '<label for="InitalHours">Initial Time</label>';
			aAddTaskForm += '<input class="text" class="text" type="text" name="InitalHours" value="00:00:00" id="InitalHours" />';

			aAddTaskForm += '<p><input id="AddTaskSubmit" type="button" value="Add Task"></p>';
		aAddTaskForm += '</form>';
		
		$('TaskAddFormHolder').set('html', aAddTaskForm);
		$('AddTaskForm').style.display = 'none';
				
		$('AddTask').addEvent('click', function(){
			if ($('AddTaskForm').style.display == 'none') $('AddTaskForm').style.display = 'block';
			else if ($('AddTaskForm').style.display == 'block') $('AddTaskForm').style.display = 'none';
		});
					
		$('AddTaskSubmit').addEvent('click', function(event){
			
			aEmail = ValidatedEmail();
			aKey = ValidatedKey();
			aUserID = ValidatedID();
			aProjectID = $('ProjectTitle').get('rel').toInt();

			aTaskTitle = $('TaskTitle').get('value');
			aInitalHours = $('InitalHours').get('value');
			
			new Request.HTML({
				method: 'get',
				url: aCurrentServerPath + 'manage/api/index.php?c=tasks/addtask/single',
				data: { 'action' : 'AddTask',
				 		'VarEml' : aEmail, 
						'VarKey' : aKey, 
						'UserID' : aUserID,
						'TaskTitle' : aTaskTitle,
						'InitalHours' : aInitalHours,
						'ProjectID' : aProjectID
					},
				onRequest: function() { 
					//log("send"); 
				},
				onComplete: function(responseNode, responseObject, responseHTML) {
					LoadWorkTimerProject(aProjectID);
				}
			}).send();
		});
	}
}

function pad(number, length)
{   
    var str = '' + number;
    while (str.length < length) 
	{
		str = '0' + str;
    }
   
    return str;
}

var timerFunction = function(){
	var second = this.second++;
	
	if(this.second == 60) {
		this.second = 00;
		this.minute++;
	}

	if(this.minute == 60) {
		this.minute = 00;
		this.hour++;
	}

	var currentTime = pad(this.hour, 2) + ':' + pad(this.minute, 2) + ':' + pad(this.second, 2);
	this.field.set('text', currentTime);
}

var trace = window.runtime.trace
var TimerEvent = window.runtime.flash.events.TimerEvent
var Timer = window.runtime.flash.utils.Timer

var theTimer;

function timerInit(){
trace("in timerInit()");
theTimer = new Timer(3000, 0);
theTimer.addEventListener(TimerEvent.TIMER, onTimer);
theTimer.start();
trace("timer started");
}

function onTimer(){
trace("timer triggered");
theTimer.stop();
theTimer.removeEventListener(TimerEvent.TIMER, onTimer);
}



function RegisterStartTimers()
{
	$$('.StartTimer').each(function(aStartTime, index){
	
		aStartTime.addEvent('click', function(){
						
			var TimerEvent = window.runtime.flash.events.TimerEvent
			var Timer = window.runtime.flash.utils.Timer

			var theTimer;

			function timerInit(){
			trace("in timerInit()");
			theTimer = new Timer(3000, 0);
			theTimer.addEventListener(TimerEvent.TIMER, onTimer);
			theTimer.start();
			trace("timer started");
			}

			function onTimer(){
			trace("timer triggered");
			theTimer.stop();
			theTimer.removeEventListener(TimerEvent.TIMER, onTimer);
			}
			
			
			
			// this.getParent().getParent().style.borderLeft = '4px solid #60CB00';
			// 			this.getParent().getParent().getElement('em').style.color = '#ADC923';
			// 						
			// 			var task_id = aStartTime.getParent().get('id').replace('Task_','').toInt();
			// 			var time = aStartTime.getParent().getParent().getElement('em').get('text');
			// 			// var myRequest = new Request({url: '{% url timer %}'}).send();
			// 
			// 			var x = time.split(':');
			// 			var hour = x[0].toInt();
			// 			var minute = x[1].toInt();
			// 			var second = x[2].toInt();
			// 
			// 			var currentCounter = new Hash({
			// 				second: second,
			// 				minute: minute,
			// 				hour: hour,
			// 				field: aStartTime.getParent().getParent().getElement('em')
			// 			});
			// 
			// 			TaskTimersArray[task_id] = timerFunction.periodical(1000, currentCounter);

			return false;
		});		
	});
}

function RegisterStopTimers()
{
	aEmail = ValidatedEmail();
	aKey = ValidatedKey();
	aUserID = ValidatedID();
	
	$$('.StopTimer').each(function(aStopTime, index){
		aStopTime.addEvent('click', function(){
			var task_id = this.getParent().get('id').replace('Task_','').toInt();
			
			this.getParent().getParent().style.borderLeft = 'none';
			this.getParent().getParent().getElement('em').style.color = '#87bad7';
			
			$clear(TaskTimersArray[task_id]);
			
			var aTotalTime = aStopTime.getParent().getParent().getElement('em').get('text');
			
			new Request.HTML({
				method: 'get',
				url: aCurrentServerPath + 'manage/api/index.php?c=tasks/savetime/single',
				data: { 'action' : 'ProjectList', 'VarEml' : aEmail, 'VarKey' : aKey, 'UserID' : aUserID, 'TaskID' : task_id, 'TotalTime' : aTotalTime},
				onRequest: function() { 
					$('Message').style.display = 'block';
					//$('Message').set('html', '<img class="Loading" src="../images/Loading.gif" alt="Loading Projects">'); 
				},
				onComplete: function(responseNode, responseObject, responseHTML) { 						
					$('Message').style.display = 'none';
				}
			}).send();
		
			return false;
		});
	});	
}

function DeleteTaskConfirmation()
{
	var deleteconf = confirm("Are you sure you want to delete this task?\n\n This cannot be undone!");
	return deleteconf;
}

function ArchiveTaskConfirmation()
{
	var archiveconf = confirm("Are you sure you want to archive this task?");
	return archiveconf;
}