import React, { useState } from 'react';
import { useData } from '../contexts/DataContext';
import { Routine, RoutineType, Priority, RoutineTask } from '../types';

const Routines: React.FC = () => {
  const { routines, addRoutine, updateRoutine, deleteRoutine, addTaskToRoutine, updateTask, deleteTask, toggleTaskCompletion } = useData();
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingRoutine, setEditingRoutine] = useState<Routine | null>(null);
  const [showTaskForm, setShowTaskForm] = useState<number | null>(null);
  
  const [newRoutine, setNewRoutine] = useState({
    title: '',
    description: '',
    type: RoutineType.DAILY,
    dayOfWeek: '',
    date: new Date().toISOString().split('T')[0],
  });

  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    startTime: '',
    endTime: '',
    priority: Priority.MEDIUM,
  });

  const handleCreateRoutine = () => {
    if (!newRoutine.title.trim()) return;
    
    addRoutine({
      title: newRoutine.title,
      description: newRoutine.description,
      type: newRoutine.type,
      dayOfWeek: newRoutine.type === RoutineType.WEEKLY ? newRoutine.dayOfWeek : undefined,
      date: newRoutine.type === RoutineType.DAILY ? newRoutine.date : undefined,
      tasks: [],
      createdBy: 1, // Assuming current user ID is 1
      isActive: true,
    });

    setNewRoutine({
      title: '',
      description: '',
      type: RoutineType.DAILY,
      dayOfWeek: '',
      date: new Date().toISOString().split('T')[0],
    });
    setShowCreateForm(false);
  };

  const handleAddTask = (routineId: number) => {
    if (!newTask.title.trim() || !newTask.startTime || !newTask.endTime) return;

    addTaskToRoutine(routineId, {
      title: newTask.title,
      description: newTask.description,
      startTime: newTask.startTime,
      endTime: newTask.endTime,
      priority: newTask.priority,
      isCompleted: false,
    });

    setNewTask({
      title: '',
      description: '',
      startTime: '',
      endTime: '',
      priority: Priority.MEDIUM,
    });
    setShowTaskForm(null);
  };

  const getPriorityColor = (priority: Priority) => {
    switch (priority) {
      case Priority.HIGH:
        return 'bg-red-100 text-red-800 border-red-200';
      case Priority.MEDIUM:
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case Priority.LOW:
        return 'bg-green-100 text-green-800 border-green-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const formatTime = (time: string) => {
    return new Date(`2000-01-01T${time}`).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Routines</h1>
        <button
          onClick={() => setShowCreateForm(true)}
          className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-dark transition-colors"
        >
          Create New Routine
        </button>
      </div>

      {/* Create Routine Form */}
      {showCreateForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">Create New Routine</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                <input
                  type="text"
                  value={newRoutine.title}
                  onChange={(e) => setNewRoutine({ ...newRoutine, title: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Enter routine title"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  value={newRoutine.description}
                  onChange={(e) => setNewRoutine({ ...newRoutine, description: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Enter routine description"
                  rows={3}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                <select
                  value={newRoutine.type}
                  onChange={(e) => setNewRoutine({ ...newRoutine, type: e.target.value as RoutineType })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value={RoutineType.DAILY}>Daily</option>
                  <option value={RoutineType.WEEKLY}>Weekly</option>
                </select>
              </div>
              
              {newRoutine.type === RoutineType.WEEKLY && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Day of Week</label>
                  <select
                    value={newRoutine.dayOfWeek}
                    onChange={(e) => setNewRoutine({ ...newRoutine, dayOfWeek: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="">Select day</option>
                    <option value="Monday">Monday</option>
                    <option value="Tuesday">Tuesday</option>
                    <option value="Wednesday">Wednesday</option>
                    <option value="Thursday">Thursday</option>
                    <option value="Friday">Friday</option>
                    <option value="Saturday">Saturday</option>
                    <option value="Sunday">Sunday</option>
                  </select>
                </div>
              )}
              
              {newRoutine.type === RoutineType.DAILY && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                  <input
                    type="date"
                    value={newRoutine.date}
                    onChange={(e) => setNewRoutine({ ...newRoutine, date: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              )}
            </div>
            
            <div className="flex gap-2 mt-6">
              <button
                onClick={handleCreateRoutine}
                className="flex-1 bg-primary text-white py-2 rounded-md hover:bg-primary-dark transition-colors"
              >
                Create Routine
              </button>
              <button
                onClick={() => setShowCreateForm(false)}
                className="flex-1 bg-gray-300 text-gray-700 py-2 rounded-md hover:bg-gray-400 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Task Form */}
      {showTaskForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">Add New Task</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                <input
                  type="text"
                  value={newTask.title}
                  onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Enter task title"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  value={newTask.description}
                  onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Enter task description"
                  rows={2}
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Start Time</label>
                  <input
                    type="time"
                    value={newTask.startTime}
                    onChange={(e) => setNewTask({ ...newTask, startTime: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">End Time</label>
                  <input
                    type="time"
                    value={newTask.endTime}
                    onChange={(e) => setNewTask({ ...newTask, endTime: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
                <select
                  value={newTask.priority}
                  onChange={(e) => setNewTask({ ...newTask, priority: e.target.value as Priority })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value={Priority.LOW}>Low</option>
                  <option value={Priority.MEDIUM}>Medium</option>
                  <option value={Priority.HIGH}>High</option>
                </select>
              </div>
            </div>
            
            <div className="flex gap-2 mt-6">
              <button
                onClick={() => handleAddTask(showTaskForm)}
                className="flex-1 bg-primary text-white py-2 rounded-md hover:bg-primary-dark transition-colors"
              >
                Add Task
              </button>
              <button
                onClick={() => setShowTaskForm(null)}
                className="flex-1 bg-gray-300 text-gray-700 py-2 rounded-md hover:bg-gray-400 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Routines List */}
      <div className="grid gap-6">
        {routines.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No routines created yet.</p>
            <p className="text-gray-400">Click "Create New Routine" to get started.</p>
          </div>
        ) : (
          routines.map((routine) => (
            <div key={routine.id} className="bg-white rounded-lg shadow-md border border-gray-200">
              <div className="p-6 border-b border-gray-200">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">{routine.title}</h3>
                    <p className="text-gray-600 mt-1">{routine.description}</p>
                    <div className="flex items-center gap-4 mt-2">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        routine.type === RoutineType.DAILY 
                          ? 'bg-blue-100 text-blue-800' 
                          : 'bg-purple-100 text-purple-800'
                      }`}>
                        {routine.type}
                      </span>
                      {routine.dayOfWeek && (
                        <span className="text-sm text-gray-500">Every {routine.dayOfWeek}</span>
                      )}
                      {routine.date && (
                        <span className="text-sm text-gray-500">{routine.date}</span>
                      )}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setShowTaskForm(routine.id)}
                      className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700 transition-colors"
                    >
                      Add Task
                    </button>
                    <button
                      onClick={() => deleteRoutine(routine.id)}
                      className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700 transition-colors"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
              
              {/* Tasks */}
              <div className="p-6">
                {routine.tasks.length === 0 ? (
                  <p className="text-gray-500 text-center py-4">No tasks added yet.</p>
                ) : (
                  <div className="space-y-3">
                    {routine.tasks.map((task) => (
                      <div
                        key={task.id}
                        className={`p-4 rounded-lg border-2 transition-all ${
                          task.isCompleted
                            ? 'bg-green-50 border-green-200'
                            : 'bg-gray-50 border-gray-200'
                        }`}
                      >
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <div className="flex items-center gap-3">
                              <button
                                onClick={() => toggleTaskCompletion(routine.id, task.id)}
                                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                                  task.isCompleted
                                    ? 'bg-green-500 border-green-500 text-white'
                                    : 'border-gray-300 hover:border-green-400'
                                }`}
                              >
                                {task.isCompleted && (
                                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                  </svg>
                                )}
                              </button>
                              <h4 className={`font-medium ${task.isCompleted ? 'line-through text-gray-500' : 'text-gray-900'}`}>
                                {task.title}
                              </h4>
                              <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getPriorityColor(task.priority)}`}>
                                {task.priority}
                              </span>
                            </div>
                            {task.description && (
                              <p className={`mt-1 text-sm ${task.isCompleted ? 'text-gray-400' : 'text-gray-600'}`}>
                                {task.description}
                              </p>
                            )}
                            <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                              <span>⏰ {formatTime(task.startTime)} - {formatTime(task.endTime)}</span>
                              {task.completedAt && (
                                <span className="text-green-600">
                                  ✅ Completed at {new Date(task.completedAt).toLocaleTimeString()}
                                </span>
                              )}
                            </div>
                          </div>
                          <button
                            onClick={() => deleteTask(routine.id, task.id)}
                            className="text-red-500 hover:text-red-700 p-1"
                          >
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                            </svg>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Routines;