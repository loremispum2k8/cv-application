import {useState } from 'react'


function Components(){

    const [editStyle,setEditSyle] = useState('flex')
    const [submitStyle,setSubmitStyle] = useState('none')
    const [inputs, setInput] = useState({
        name:'',
        email:'',
        phone:'',
        studyName: '',
        studyTitle: '',
        studyStart: '',
        studyEnd: '',
        studies: [],
        companyName:'',
        positionTitle:'',
        responsabilities:'',
        jobStart:'',
        jobEnd:'',
        jobs: [],
    })


    function hideEdit(){
        setEditSyle('none')
        setSubmitStyle('flex')
    }
    function hideSubmit(){
        setEditSyle('flex')
        setSubmitStyle('none')
    }

    // GENERALS
    function updateName(e){
        console.log(inputs)
        setInput({...inputs,name:e.target.value})
    }
    function updateEmail(e){
        console.log(inputs)
        setInput({...inputs,email:e.target.value})
    }
    function updateNumber(e){
        console.log(inputs)
        setInput({...inputs,phone:e.target.value})
    }
    // GENERALS



    // STUDIES
    function updateStudyName(e){
        setInput({...inputs,studyName:e.target.value})
        console.log(inputs)
    }
    function updateStudyTitle(e){
        setInput({...inputs,studyTitle:e.target.value})
        console.log(inputs)
    }
    function updateStudyStart(e){
        setInput({...inputs,studyStart:e.target.value})
        console.log(inputs)
    }
    function updateStudyEnd(e){
        setInput({...inputs,studyEnd:e.target.value})
        console.log(inputs)
    }

    function updateStudies(){

        const newStudy = {
            id: crypto.randomUUID(),
            studyName: inputs.studyName,
            studyTitle: inputs.studyTitle,
            studyStart: inputs.studyStart,
            studyEnd: inputs.studyEnd
        };

        setInput({...inputs, studies:[...inputs.studies,newStudy], studyName:'', studyTitle:'', studyStart:'', studyEnd:''})

        console.log(inputs)

    }
    // STUDIES



    // JOBS
    function updateCompanyName(e){
        console.log(inputs)
        setInput({...inputs,companyName:e.target.value})
    }
    function updatePositionTitle(e){
        console.log(inputs)
        setInput({...inputs,positionTitle:e.target.value})
    }
    function updateRresponsabilities(e){
        console.log(inputs)
        setInput({...inputs,responsabilities:e.target.value})
    }
    function updateJobStart(e){
        console.log(inputs)
        setInput({...inputs,jobStart:e.target.value})
    }
    function updateJobEnd(e){
        console.log(inputs)
        setInput({...inputs,jobEnd:e.target.value})
    }
    function updateJobs(){

        const newJob = {
            id: crypto.randomUUID(),
            companyName: inputs.companyName,
            positionTitle: inputs.positionTitle,
            responsabilities: inputs.responsabilities,
            jobStart: inputs.jobStart,
            jobEnd: inputs.jobEnd
        };

        setInput({...inputs, jobs:[...inputs.jobs,newJob], companyName:'', positionTitle:'', responsabilities:'', jobStart:'', jobEnd:''})

        console.log(inputs)

    }
    // JOBS


    function deleteEducation(e){
        for(let study of inputs.studies){
            if(study.id === e.target.parentElement.id){
                setInput({...inputs,studies: inputs.studies.filter(input => input.id !== e.target.parentElement.id)})
                break;
            }
        }
    }

    function deleteJob(e){
        for(let job of inputs.jobs){
            if(job.id === e.target.parentElement.id){
                setInput({...inputs,jobs: inputs.jobs.filter(input => input.id !== e.target.parentElement.id)})
                break;
            }
        }
    }


    return(
        <>
            <div className='group' style={{display: editStyle}}>
                <div className='general'>
                    <h3>General</h3>
                    <label>
                        Name:
                        <input type="text" value={inputs.name} onChange={(e)=>{updateName(e)}} />
                    </label>
                    <label>
                        Email:
                        <input type="email" value={inputs.email} onChange={(e)=>{updateEmail(e)}} />
                    </label>
                    <label>
                        Phone:
                        <input type="tel" value={inputs.phone} onChange={(e)=>{updateNumber(e)}} />
                    </label>
                </div>

                <div className="education">
                    <h3>Education</h3>
                    <div className='inputOutput'>
                        <div className='educationInputs'>
                            <label >
                                School name:
                                <input value={inputs.studyName} onChange={updateStudyName} type="text" />
                            </label>
                            <label >
                                Title of study:
                                <input value={inputs.studyTitle} onChange={updateStudyTitle} type="text" />
                            </label>
                            <label >
                                Years of study:
                                <div className='studyYears'><input value={inputs.studyStart} type="number" onChange={updateStudyStart} min="1900" max="2100" />-<input type="number" value={inputs.studyEnd} onChange={updateStudyEnd} min="1900" max="2100" /></div>
                            </label> 
                        </div>

                        <div className='educationOutputs'>
                            <ul>
                                {inputs.studies.map(study=>
                                    <li key={study.id} id={study.id} className="educationRow"> "{study.studyName}" / {study.studyTitle} / {study.studyStart} - {study.studyEnd} <p className="deleteEducation" onClick={(e)=>{deleteEducation(e)}}>x</p> </li>
                                )}
                            </ul>
                        </div>
                    </div>
                </div>

                <button onClick={updateStudies}>Include Studies</button>


                <div className='practicalExperience'>
                    <h3>Practical experience</h3>
                    <div className='inputOutput'>
                        <div className='practicalInputs'>
                            <label >
                                Company name:
                                <input value={inputs.companyName} onChange={updateCompanyName}  type="text" />
                            </label>
                            <label >
                                Position title:
                                <input value={inputs.positionTitle} onChange={updatePositionTitle}  type="text" />
                            </label>
                            <label >
                                 Responsibilities:
                                <input value={inputs.responsabilities} onChange={updateRresponsabilities}  type="text" />
                            </label>
                            <label >
                                Working period:
                                <div className='experienceDate'><p>From </p><input value={inputs.jobStart} onChange={updateJobStart}  type="date"/></div><div className='experienceDate'><p>Until </p><input value={inputs.jobEnd} onChange={updateJobEnd}  type="date"/></div>
                            </label>
                        </div>

                        <div className='practicalOutputs'>
                            <ul>
                                {inputs.jobs.map(job=>
                                    <li key={job.id} id={job.id} className="jobRow"> "{job.companyName}" / {job.positionTitle} / {job.responsabilities} / {job.jobStart} - {job.jobEnd} <p className="deleteWork" onClick={(e)=>{deleteJob(e)}}>x</p> </li>
                                )}
                            </ul>
                        </div>
                    </div>
                </div>

                <button onClick={updateJobs}>Include Experience</button>

                <button className='finishBtn' onClick={hideEdit}>Submit</button>

            </div>

            <div className='group showGroup' style={{display: submitStyle}}>
                <div className='generals'>
                    <h2>{inputs.name}</h2>
                    <p>Email: {inputs.email}</p>
                    <p>Tel: {inputs.phone}</p>
                </div>
                <div className='studies'>
                    <h2>Studies</h2>
                    <p className='description'>School name / Study title / starting year - finishing year</p>
                    <hr />
                    <ul>
                        {inputs.studies.map(study=>
                                    <li key={study.id} className="showStudies"> "{study.studyName}" / {study.studyTitle} / {study.studyStart}-{study.studyEnd}</li>
                        )}
                    </ul>
                </div>
                <div className='jobs'>
                    <h2>Practical Experience</h2>
                    <p className='description'>Company name / Postion title / Responsabilities / starting year - finishing year</p>
                    <hr />
                    <ul>
                        {inputs.jobs.map(job=>
                            <li key={job.id} className="jobRow"> "{job.companyName}" / {job.positionTitle} / {job.responsabilities} / {job.jobStart} - {job.jobEnd}</li>
                        )}
                    </ul>
                </div>
                <button className='finishBtn' onClick={hideSubmit}>Edit</button>
            </div>

        </>
    )
}

export default Components