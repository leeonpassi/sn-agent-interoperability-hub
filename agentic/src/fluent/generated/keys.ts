import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    '93c7e1cd59ae5e88b2d4fac216d0488b': {
                        table: 'sn_aia_agent'
                        id: '93c7e1cd59ae5e88b2d4fac216d0488b'
                    }
                    'agent-access': {
                        table: 'sys_security_acl'
                        id: '602a86d5f2974c03b281ba9a570bf05e'
                    }
                    api: {
                        table: 'sys_ws_definition'
                        id: '13b8671478e3486990f0ca66095a4853'
                    }
                    bc39016786ec5b0cb0e361170d443969: {
                        table: 'sn_aia_usecase'
                        id: 'bc39016786ec5b0cb0e361170d443969'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: '8190d924c44146ad995243ffed3b34b9'
                    }
                    'deny-create': {
                        table: 'sys_security_acl'
                        id: 'd80309463ade40c4bca6766cef294721'
                    }
                    'deny-delete': {
                        table: 'sys_security_acl'
                        id: '22b41e7cf76c4dc594f12901f578974b'
                    }
                    'deny-write': {
                        table: 'sys_security_acl'
                        id: 'f33c7efdbe00435389043d630fecfe9e'
                    }
                    'flow-access': {
                        table: 'sys_security_acl'
                        id: '523dd0a1f8c44ad3808441779af44a0a'
                    }
                    invoke: {
                        table: 'sys_security_acl'
                        id: '0eaccc4e769f4a4ab5e4c4c8591f2b37'
                    }
                    nav: {
                        table: 'sys_app_application'
                        id: '4e75e26665ea40cbab6bba9a812dc373'
                    }
                    open: {
                        table: 'sys_app_module'
                        id: '5c4da5589e7e46f095fbbca97fef22f9'
                    }
                    operate: {
                        table: 'sys_ws_operation'
                        id: 'adf5506ff6204722a2c7466c20b11097'
                    }
                    own: {
                        table: 'sys_security_acl'
                        id: '9b682fc4eb884a8aaff7d654fb1f0352'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: 'a9b3bd7530d4438c8c9b832eddd31d79'
                    }
                    page: {
                        table: 'sys_security_acl'
                        id: 'ff354b3c82d549ee88bb8fc9d2ba8f04'
                    }
                    src_server_brief_js: {
                        table: 'sys_module'
                        id: '5802ab23fc6f4280a95b95273ada1de6'
                    }
                    src_server_inspect_js: {
                        table: 'sys_module'
                        id: '52aa9f5cef3049f39ea58a0aca3d2647'
                    }
                    src_server_operate_js: {
                        table: 'sys_module'
                        id: 'e0e735269e9943649ef23fe20c578ab3'
                    }
                }
                composite: [
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '0c540f144138405180e53df8ef977b9c'
                        key: {
                            application_file: 'a25e31f179164e578b7ecdf6becc8e68'
                            source_artifact: '24b8ea7cbacd4cb4be3b70a885b70eda'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '1efecc58a8784e1f9a84ed92eebad9eb'
                        key: {
                            sys_security_acl: 'ff354b3c82d549ee88bb8fc9d2ba8f04'
                            sys_user_role: {
                                id: 'a790495105274cb3acb104305f3868b9'
                                key: {
                                    name: 'x_snc_ai_bridge.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sn_aia_team_member'
                        id: '21fa26129c564b4598932b210ca20428'
                        key: {
                            agent: '93c7e1cd59ae5e88b2d4fac216d0488b'
                            team: {
                                id: 'd722a86a18594b8ea73f764b9c3f7f0b'
                                key: {
                                    name: 'Agent Interoperability Hub specialists'
                                }
                            }
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact'
                        id: '24b8ea7cbacd4cb4be3b70a885b70eda'
                        key: {
                            name: 'x_snc_ai_bridge_assist.do - BYOUI Files'
                        }
                    },
                    {
                        table: 'sys_ui_page'
                        id: '2c19c1d9494c4bf49227f2a4bd698c4c'
                        key: {
                            endpoint: 'x_snc_ai_bridge_assist.do'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '30b380888d294137a6cbba82a97cce86'
                        key: {
                            name: 'x_snc_ai_bridge_case'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '378ea91c9e234f81a3f5e7364727a6c4'
                        key: {
                            name: 'x_snc_ai_bridge/bundle'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3cccbab13d5e44f7b4d2cf861265e3a8'
                        key: {
                            name: 'x_snc_ai_bridge_case'
                            element: 'evidence'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '51cbaa9f5dca4af38a4b8300b80a0b23'
                        key: {
                            sys_security_acl: '602a86d5f2974c03b281ba9a570bf05e'
                            sys_user_role: {
                                id: 'a790495105274cb3acb104305f3868b9'
                                key: {
                                    name: 'x_snc_ai_bridge.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sn_aia_usecase_config_override'
                        id: '556a94b3796e4a368d52aca210182f4b'
                        key: {
                            usecase_configuration: 'bc39016786ec5b0cb0e361170d443969'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '61659889c56d4e12bba3607d029824a4'
                        key: {
                            name: 'x_snc_ai_bridge_case'
                            element: 'evidence'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '632613961fa54688b5174bde1d37a4a9'
                        key: {
                            sys_security_acl: '0eaccc4e769f4a4ab5e4c4c8591f2b37'
                            sys_user_role: {
                                id: 'a790495105274cb3acb104305f3868b9'
                                key: {
                                    name: 'x_snc_ai_bridge.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_agent_access_role_configuration'
                        id: '7067578ccfe64863a4b987495fe8c422'
                        key: {
                            agent: '93c7e1cd59ae5e88b2d4fac216d0488b'
                        }
                    },
                    {
                        table: 'sn_aia_tool'
                        id: '786d289dda50496797ca2b4b3b430b16'
                        key: {
                            name: 'x_snc_ai_bridge_brief'
                        }
                    },
                    {
                        table: 'sn_aia_agent_config'
                        id: '7aef1da0ac22491d823124738def7f39'
                        key: {
                            agent: '93c7e1cd59ae5e88b2d4fac216d0488b'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7b25bdc13d7c4306a786ba6a36f8c97f'
                        key: {
                            name: 'x_snc_ai_bridge_case'
                            element: 'subject'
                        }
                    },
                    {
                        table: 'sys_agent_access_role_configuration'
                        id: '7b89edb9e90642dba49ea34671b10a39'
                        key: {
                            agent: 'bc39016786ec5b0cb0e361170d443969'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8044600ad98f41d79e7a29b1368f8908'
                        key: {
                            name: 'x_snc_ai_bridge_case'
                            element: 'rationale'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '81ec4fbcbdc2413ca10ccbd985e06cc2'
                        key: {
                            sys_security_acl: '523dd0a1f8c44ad3808441779af44a0a'
                            sys_user_role: {
                                id: 'a790495105274cb3acb104305f3868b9'
                                key: {
                                    name: 'x_snc_ai_bridge.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8ab93b79089840e5b29752c47d9e6d47'
                        key: {
                            name: 'x_snc_ai_bridge_case'
                            element: 'disposition'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '93abb84cdb444c669a57f24c2f6dff50'
                        key: {
                            application_file: '378ea91c9e234f81a3f5e7364727a6c4'
                            source_artifact: '24b8ea7cbacd4cb4be3b70a885b70eda'
                        }
                    },
                    {
                        table: 'sn_aia_tool'
                        id: '9d79fa7c3e8040e195ed0374c7bb24ef'
                        key: {
                            name: 'x_snc_ai_bridge_inspect'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: 'a25e31f179164e578b7ecdf6becc8e68'
                        key: {
                            name: 'x_snc_ai_bridge/bundle.js.map'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'a5523e6c3e144222b46b67dca8df0505'
                        key: {
                            sys_security_acl: '9b682fc4eb884a8aaff7d654fb1f0352'
                            sys_user_role: {
                                id: 'a790495105274cb3acb104305f3868b9'
                                key: {
                                    name: 'x_snc_ai_bridge.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'a790495105274cb3acb104305f3868b9'
                        key: {
                            name: 'x_snc_ai_bridge.operator'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b02f6f9611b341fdb62ac9f4399b4536'
                        key: {
                            name: 'x_snc_ai_bridge_case'
                            element: 'rationale'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'b591439f912a48d2a486b3df5b21049c'
                        key: {
                            name: 'x_snc_ai_bridge_case'
                        }
                    },
                    {
                        table: 'sn_aia_agent_tool_m2m'
                        id: 'bf42dd2db1a24ae4863880864dc34217'
                        key: {
                            agent: '93c7e1cd59ae5e88b2d4fac216d0488b'
                            tool: '786d289dda50496797ca2b4b3b430b16'
                            name: 'x_snc_ai_bridge_brief'
                        }
                    },
                    {
                        table: 'sn_aia_version'
                        id: 'c648056094264f6e8d080e34f2dfeae6'
                        key: {
                            target_id: '93c7e1cd59ae5e88b2d4fac216d0488b'
                            version_name: 'Evidence review'
                        }
                    },
                    {
                        table: 'sn_aia_agent_tool_m2m'
                        id: 'cf165f050b084ca198f9b5f2117a0482'
                        key: {
                            agent: '93c7e1cd59ae5e88b2d4fac216d0488b'
                            tool: '9d79fa7c3e8040e195ed0374c7bb24ef'
                            name: 'x_snc_ai_bridge_inspect'
                        }
                    },
                    {
                        table: 'sn_aia_team'
                        id: 'd722a86a18594b8ea73f764b9c3f7f0b'
                        key: {
                            name: 'Agent Interoperability Hub specialists'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'd9c857d4b0214b05956584de08f153f2'
                        key: {
                            name: 'x_snc_ai_bridge_case'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'dc91367c63e341a298c34a166c9f8243'
                        key: {
                            name: 'x_snc_ai_bridge_case'
                            element: 'disposition'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'e771f30bfd7843cea0fe26c6d60e4b37'
                        key: {
                            application_file: '2c19c1d9494c4bf49227f2a4bd698c4c'
                            source_artifact: '24b8ea7cbacd4cb4be3b70a885b70eda'
                        }
                    },
                    {
                        table: 'sn_aia_version'
                        id: 'ebfafe92d2a244ecaad34331d74829c5'
                        key: {
                            target_id: 'bc39016786ec5b0cb0e361170d443969'
                            version_name: 'Operator request'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ec74172eeb4743a5a2db835b2188d361'
                        key: {
                            name: 'x_snc_ai_bridge_case'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ef7d7d99883c404bb3fa00871d4ab544'
                        key: {
                            name: 'x_snc_ai_bridge_case'
                            element: 'subject'
                            language: 'en'
                        }
                    },
                ]
            }
        }
    }
}
