import React, { Component } from 'react';

class StudentPage extends Component {
  constructor(props) {
    super(props);
    this.state = {};
  }

  render() {
    const { students = [] } = this.props;

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
        <div className="max-w-full mx-auto">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h1 className="text-3xl font-bold text-slate-800 mb-8 text-center">Student Portal</h1>
            
            <div className="overflow-hidden rounded-lg shadow-sm border border-slate-200 mb-8">
              <table className="w-full table-fixed">
                <thead className="bg-gradient-to-r from-slate-50 to-slate-100">
                  <tr>
                    <th className="w-24 px-6 py-4 text-center text-sm font-semibold text-slate-700 uppercase tracking-wider">#</th>
                    <th className="w-1/3 px-6 py-4 text-center text-sm font-semibold text-slate-700 uppercase tracking-wider">Name</th>
                    <th className="w-32 px-6 py-4 text-center text-sm font-semibold text-slate-700 uppercase tracking-wider">Age</th>
                    <th className="w-32 px-6 py-4 text-center text-sm font-semibold text-slate-700 uppercase tracking-wider">Grade</th>
                    <th className="w-1/3 px-6 py-4 text-center text-sm font-semibold text-slate-700 uppercase tracking-wider">Email</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-slate-200">
                  {students.map((student, index) => (
                    <tr key={student._id || index} className="hover:bg-slate-50 transition-colors duration-200">
                      <td className="w-24 px-6 py-4 text-center">
                        <span className="inline-flex items-center justify-center w-8 h-8 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold">
                          {index + 1}
                        </span>
                      </td>
                      <td className="w-1/3 px-6 py-4 text-center">
                        <div className="flex items-center justify-center">
                          <div className="flex-shrink-0 h-10 w-10">
                            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                              <span className="text-white font-semibold text-sm">
                                {student.name.charAt(0).toUpperCase()}
                              </span>
                            </div>
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-slate-900">{student.name}</div>
                          </div>
                        </div>
                      </td>
                      <td className="w-32 px-6 py-4 text-center text-sm text-slate-600">{student.age}</td>
                      <td className="w-32 px-6 py-4 text-center">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          student.grade === 'A' ? 'bg-green-100 text-green-800' :
                          student.grade === 'B' ? 'bg-blue-100 text-blue-800' :
                          student.grade === 'C' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {student.grade}
                        </span>
                      </td>
                      <td className="w-1/3 px-6 py-4 text-center text-sm text-slate-600">{student.email}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </div>
        </div>
      </div>
    );
  }
}

export default StudentPage;
