const WAYPOINTS = 'roygbv';

export const getFullWaypoints = (program) => {
    const fullWaypoints = WAYPOINTS.repeat(program.length);
    return fullWaypoints;
}

export const getProgram = (program) => {
    return program;
}

export const getDistance = (program) => {
    const fullWaypointsArray = getFullWaypoints(program).split('');
    let distance = 0;
    let position = 0;

    for(let i = 0; i < program.length; i++) {
        for(let j=position; j < fullWaypointsArray.length; j++) {

            if((i === program.length-1) && fullWaypointsArray[j] === program[i]) {
                break;
            }
            if(fullWaypointsArray[j] === program[i]) {
                position++;
                distance++;
                break;
            }
            position++;
            distance++;
        }
    }
    return distance;
}

export const getWaypointsDistance = () => {
    const waypointsDistance = {};
    for(let i= 0; i < WAYPOINTS.length; i++) {
        if(WAYPOINTS[i] === 'r') {
            //waypointsDistance.push({ waypoint: WAYPOINTS[i], distance: 6 });
            waypointsDistance[WAYPOINTS[i]] =  6;
        } else {
            //waypointsDistance.push({ waypoint: WAYPOINTS[i], distance: i });
            waypointsDistance[WAYPOINTS[i]] =  i;
        }
    }
    return waypointsDistance;
}

export const getAssociatedProgramWithDistance = (program) => {
    const associatedProgram = [];
    const waypointsDistance = getWaypointsDistance();
    for(let i=0; i<program.length; i++) {
        const obj = {};
        obj[program[i]] = waypointsDistance[program[i]];
        associatedProgram.push(obj);
        //associatedProgram[program[i]] = waypointsDistance[program[i]];
    }
    return associatedProgram;
}

export const getSortedProgram = (program) => {
    const associatedProgram = getAssociatedProgramWithDistance(program);
    const sortedAssociatedProgram = associatedProgram.sort((a,b) => Object.values(b)[0] - Object.values(a)[0]);
    const sortedAssociatedProgramKeys = sortedAssociatedProgram.map((waypoint) => Object.keys(waypoint)[0]);
    return sortedAssociatedProgramKeys.join('');
}

export const getDistanceFromRearrangedProgram = (program) => {
    const sortedProgram = getSortedProgram(program);
    const fullWaypointsArray = getFullWaypoints(program).split('');
    let distance = 0;
    let position = 0;

    for(let i = 0; i < sortedProgram.length; i++) {
        for(let j=position; j < fullWaypointsArray.length; j++) {

            if (i===0 && j===0 && sortedProgram[i] === fullWaypointsArray[j]) {
                position++;
                distance++;
                continue;
            }
            if((i === sortedProgram.length-1) && fullWaypointsArray[j] === sortedProgram[i]) {
                break;
            }
            if(fullWaypointsArray[j] === sortedProgram[i]) {
                position++;
                distance++;
                break;
            }
            position++;
            distance++;
        }
    }
    return distance;
}
