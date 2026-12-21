(function(request,response){
    try {
        response.setHeader('Cache-Control','no-store');
        var body = request.body.data;
        if (body.action === 'agent_sample') {
            if (!gs.hasRole('admin')) throw Error('denied');
            var run = new DecisionEngine().read(body.id);
            if (!run.own || run.result.source !== 'simulation') throw Error('denied');
            var row = new GlideRecord('x_snc_lp_bridge_run');
            if (!row.get(body.id)) throw Error('missing');
            var input = JSON.parse(JSON.parse(row.getValue('snapshot')).request).input;
            if (JSON.stringify(input) !== JSON.stringify({"rows":[{"agent":"Contract","caseId":"CS1","result":"MATCH","mode":"Read","age":1},{"agent":"Voice","caseId":"CS2","result":"PASS","mode":"Read","age":2}]})) throw Error('invalid');
            var answer = new sn_aia.AiAgentRuntimeUtil().startAiAgentConversation({
                targetRecordId:body.id,targetTable:'x_snc_lp_bridge_run',usecaseId:'a2fe91fb4b1c58e1a2e086601e116d7a',
                conversationUser:gs.getUserID(),objective:'Evaluate this synthetic JSON with your assigned tool and report the decision: '+JSON.stringify({"rows":[{"agent":"Contract","caseId":"CS1","result":"MATCH","mode":"Read","age":1},{"agent":"Voice","caseId":"CS2","result":"PASS","mode":"Read","age":2}]})
            });
            response.setBody({execution:answer});
            return;
        }
        response.setBody(new DecisionEngine().execute(body));
    } catch(err) {
        var reason = String(err.message);
        var codes = {denied:403,missing:404,blocked:409,conflict:409,stale:409,unmapped:503,ambiguous:409};
        response.setStatus(codes[reason] || 422);
        response.setBody({error:codes[reason] ? reason : 'invalid'});
    }
})(request,response);
