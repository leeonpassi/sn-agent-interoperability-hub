import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    '0b88869518db54b6bdb574cb0f5d1105': {
                        table: 'sn_aia_agent'
                        id: '0b88869518db54b6bdb574cb0f5d1105'
                    }
                    '53706a7a503252b3b293210ce4a7caf4': {
                        table: 'sys_script_include'
                        id: '53706a7a503252b3b293210ce4a7caf4'
                    }
                    a2fe91fb4b1c58e1a2e086601e116d7a: {
                        table: 'sn_aia_usecase'
                        id: 'a2fe91fb4b1c58e1a2e086601e116d7a'
                    }
                    'assistant-access': {
                        table: 'sys_security_acl'
                        id: '029b7d57d70240eeab61d346e71f717c'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: 'f7b5ff27839441c0a0e97457df676c7e'
                    }
                    decide: {
                        table: 'sys_ws_operation'
                        id: '62d98c4e258d487296536cd972e86a80'
                    }
                    'decision-api': {
                        table: 'sys_ws_definition'
                        id: '59092ae8bbac45389c8f7ce85a4405ae'
                    }
                    dispatch: {
                        table: 'sys_script'
                        id: '52d47592a02c4c2384970c3bfc44c303'
                    }
                    engine: {
                        table: 'sys_script_include'
                        id: '03f0f4a5997f4901bfc06429d9746036'
                    }
                    gateway: {
                        table: 'sys_rest_message'
                        id: 'dfc9648d4f3b4c6b81d7c9f53569dc83'
                    }
                    initialize: {
                        table: 'sys_script'
                        id: 'be6ae1886aa04e98b70d7235a398ebbd'
                    }
                    invoke: {
                        table: 'sys_security_acl'
                        id: '3f9ccba36e0347e3991abdd43fcbcaa4'
                    }
                    launch: {
                        table: 'sys_app_module'
                        id: '7e23305cc7e343898a76efe668262b0f'
                    }
                    list: {
                        table: 'sys_app_module'
                        id: '9c19e6cf3efd409db651c4dea6666cc6'
                    }
                    lookup: {
                        table: 'sys_ws_operation'
                        id: '8a16ae5306494f629451699f78c71e16'
                    }
                    menu: {
                        table: 'sys_app_application'
                        id: '72da29fadc0741c597dad5c1a74ef22d'
                    }
                    'no-delete': {
                        table: 'sys_security_acl'
                        id: '5fc6e64fb0a244b983d3a85cf578cba3'
                    }
                    'no-edit': {
                        table: 'sys_security_acl'
                        id: 'a0711d59493243eeb75136f40941d4f7'
                    }
                    own: {
                        table: 'sys_security_acl'
                        id: 'ca94ca53ccac47118a84579e7c1b19a0'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: 'df0acfe9f98b48d39e41243fb067ec1f'
                    }
                    'page-access': {
                        table: 'sys_security_acl'
                        id: 'e98f6f7bce4a4f5f87fa39614882a535'
                    }
                    protocol: {
                        table: 'sys_ws_operation'
                        id: '080cdd40e1c34f66932d0635923500b4'
                    }
                    'review-create': {
                        table: 'sys_security_acl'
                        id: 'e08ba17e9494439b9d78144ff5cad83c'
                    }
                    'review-delete': {
                        table: 'sys_security_acl'
                        id: 'fc50690cac404dfb8a9972bbb8b7bed2'
                    }
                    'review-read': {
                        table: 'sys_security_acl'
                        id: '279abb2d386041eb96828f921f11db2e'
                    }
                    'review-write': {
                        table: 'sys_security_acl'
                        id: 'cd1509ba4a8e4950aa865839b0e1cab7'
                    }
                    'run-create': {
                        table: 'sys_security_acl'
                        id: '43b25579260e4f0db72cdc15a687ac43'
                    }
                    'run-delete': {
                        table: 'sys_security_acl'
                        id: '60059d94c2984d68ad925a818b6d0a5e'
                    }
                    'run-read': {
                        table: 'sys_security_acl'
                        id: 'cd5d6d1681a94e9db7a50aaffee1d90d'
                    }
                    'run-write': {
                        table: 'sys_security_acl'
                        id: 'c5ed5f86df9b4657a955725dcf544e18'
                    }
                    scorecard: {
                        table: 'sys_script_include'
                        id: '5146cecf19484b5db9fb1b0837a992c2'
                    }
                    src_server_agent_server_js: {
                        table: 'sys_module'
                        id: '43f45790ba894f969d539d1e6a2afbf9'
                    }
                    src_server_DecisionLookup_server_js: {
                        table: 'sys_module'
                        id: '67173890d4a64ddc92015addd2a9e013'
                    }
                    src_server_dispatch_server_js: {
                        table: 'sys_module'
                        id: 'a4318c994c494434b77b688656a714ae'
                    }
                    src_server_engine_server_js: {
                        table: 'sys_module'
                        id: '508d62a514e04e439e68de9e063fbddd'
                    }
                    src_server_lookup_server_js: {
                        table: 'sys_module'
                        id: 'd7bdcbfd7fcd434b8bc4789dce1447c2'
                    }
                    src_server_mcp_server_js: {
                        table: 'sys_module'
                        id: '6d2657ae75974366b802dfb6cbbd20c4'
                    }
                    src_server_run_server_js: {
                        table: 'sys_module'
                        id: '97021ea83a9044739c915bce4a1d12ba'
                    }
                    src_server_scorecard_server_js: {
                        table: 'sys_module'
                        id: 'e34782efaa794284bb5bcf5e4815930f'
                    }
                    submit: {
                        table: 'sys_security_acl'
                        id: '44d01d68d358477aab6a216ee355e1ed'
                    }
                    'workflow-access': {
                        table: 'sys_security_acl'
                        id: '8470699647244a1db5053eb8c8ad93b9'
                    }
                }
                composite: [
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '0000dfe3c06a4d23a94b8d2007498cb7'
                        key: {
                            application_file: 'b703fb3639894a0d86a008e5a6112f6b'
                            source_artifact: '0caa590269a24d4caade495f1865dd63'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '00e755e2873b4a1897d7313c3cb1ccda'
                        key: {
                            name: 'x_snc_lp_bridge_review'
                            element: 'run_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '03109d7fd1a94d5d994c5685deb88799'
                        key: {
                            name: 'x_snc_lp_bridge_review'
                            element: 'run_id'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '0354b76c118d4830a6dcd7db454bad2a'
                        key: {
                            name: 'x_snc_lp_bridge/vendor-react-dom--37d902c4'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0680520f91fb426b88932af9a9ae16ed'
                        key: {
                            name: 'x_snc_lp_bridge_request'
                            element: 'payload'
                        }
                    },
                    {
                        table: 'sys_agent_access_role_configuration'
                        id: '070a4a798ff2453ca6f9e334b16bba07'
                        key: {
                            agent: '0b88869518db54b6bdb574cb0f5d1105'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '09698b043d5d43b4b3083a2981f2ce14'
                        key: {
                            name: 'x_snc_lp_bridge_review'
                            element: 'reviewer_id'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '09ab6d47fa1c4ad7935ab1fa7cb4b2ad'
                        key: {
                            name: 'x_snc_lp_bridge_run'
                            element: 'owner_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '09c3944889f14d0892c35248c89756ac'
                        key: {
                            name: 'x_snc_lp_bridge_request'
                            element: 'trace_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_aia_tool'
                        id: '0b09bbfbcc5d4477bb3b618ed080f712'
                        key: {
                            name: 'x_snc_lp_bridge_evaluate'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact'
                        id: '0caa590269a24d4caade495f1865dd63'
                        key: {
                            name: 'x_snc_lp_bridge_workbench.do - BYOUI Files'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0e34405c33fd459d85a5763447a668ce'
                        key: {
                            name: 'x_snc_lp_bridge_run'
                            element: 'key_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '13af0fbd9ffb430980bb8ae12dfca526'
                        key: {
                            name: 'x_snc_lp_bridge_run'
                            element: 'snapshot'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '1cf477378f09471496c7b6c8c3cb240f'
                        key: {
                            name: 'x_snc_lp_bridge_review'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '232ae3e9338e490c88d0cb2fb3b98791'
                        key: {
                            sys_security_acl: '8470699647244a1db5053eb8c8ad93b9'
                            sys_user_role: {
                                id: '80f0991d2d484a7787decf70b3354eb7'
                                key: {
                                    name: 'x_snc_lp_bridge.requester'
                                }
                            }
                        }
                    },
                    {
                        table: 'sn_aia_team_member'
                        id: '2992585fda72436b96f376d869a0b934'
                        key: {
                            agent: '0b88869518db54b6bdb574cb0f5d1105'
                            team: {
                                id: 'efbedac2057a46a78cc1731df31c2e68'
                                key: {
                                    name: 'Agent Interoperability Hub Reviewers'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '36da34f50bac4fd798305e36e3e7b03d'
                        key: {
                            name: 'x_snc_lp_bridge_request'
                            element: 'payload'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '382292afe382404cbfa0d582f0e3d62b'
                        key: {
                            name: 'x_snc_lp_bridge_run'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sn_aia_usecase_config_override'
                        id: '3a8e2184c0de490ba97b25fa69106e16'
                        key: {
                            usecase_configuration: 'a2fe91fb4b1c58e1a2e086601e116d7a'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3c01fa9404594e6ea1787b979b0bc04e'
                        key: {
                            name: 'x_snc_lp_bridge_request'
                            element: 'stage'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3eeac812c8e748f88068dc6387103950'
                        key: {
                            name: 'x_snc_lp_bridge_request'
                            element: 'trace_id'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '42100465014a45309730c624ab449a09'
                        key: {
                            name: 'x_snc_lp_bridge_review'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '5a825f53c95c46d3b2bc72535e646b31'
                        key: {
                            name: 'x_snc_lp_bridge_request'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '5c1659e7840a4ccbba97c34ef55d55f7'
                        key: {
                            sys_security_acl: '3f9ccba36e0347e3991abdd43fcbcaa4'
                            sys_user_role: {
                                id: '80f0991d2d484a7787decf70b3354eb7'
                                key: {
                                    name: 'x_snc_lp_bridge.requester'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_rest_message_fn'
                        id: '654c5bc830d4441dbdd9703fd579eefd'
                        key: {
                            rest_message: 'dfc9648d4f3b4c6b81d7c9f53569dc83'
                            function_name: 'submit'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6e4e832ec4bc47b7bf37090ac2b713ed'
                        key: {
                            name: 'x_snc_lp_bridge_review'
                            element: 'reviewer_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '6f6c0c575f8843b0a16c0aace7060134'
                        key: {
                            application_file: '0354b76c118d4830a6dcd7db454bad2a'
                            source_artifact: '0caa590269a24d4caade495f1865dd63'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6fc9020f669c434797feae8a4fd45631'
                        key: {
                            name: 'x_snc_lp_bridge_review'
                            element: 'verdict'
                            language: 'en'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '72f6ce33c4344ad1bf82e254c5f3e447'
                        key: {
                            name: 'x_snc_lp_bridge_request'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '79082a1a85af44a983df3f699dfd2479'
                        key: {
                            name: 'x_snc_lp_bridge_run'
                            element: 'result_json'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '79645a97e40348399200a249efb9fdf2'
                        key: {
                            name: 'x_snc_lp_bridge_request'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7c9078b30a3a4b069f5c51621f86a78e'
                        key: {
                            name: 'x_snc_lp_bridge_request'
                            element: 'outcome'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '80f0991d2d484a7787decf70b3354eb7'
                        key: {
                            name: 'x_snc_lp_bridge.requester'
                        }
                    },
                    {
                        table: 'sn_aia_agent_tool_m2m'
                        id: '835d9038c71f49e8835469932657cc6f'
                        key: {
                            agent: '0b88869518db54b6bdb574cb0f5d1105'
                            tool: '0b09bbfbcc5d4477bb3b618ed080f712'
                            name: 'x_snc_lp_bridge_evaluate'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '865a5cc3b5484aaaba3232cb98543e0f'
                        key: {
                            name: 'x_snc_lp_bridge/main.js.map'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '89d27815911f4900be6266470dd7d798'
                        key: {
                            name: 'x_snc_lp_bridge_review'
                            element: 'verdict'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8a80b43602bf4140a24eb33f425ce21f'
                        key: {
                            name: 'x_snc_lp_bridge_run'
                            element: 'snapshot'
                        }
                    },
                    {
                        table: 'sys_ui_page'
                        id: '962eee9d35324fc3b1fed5ae38f54d13'
                        key: {
                            endpoint: 'x_snc_lp_bridge_workbench.do'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '98b5dd62fe3e45ea93dd2cc495fd1d45'
                        key: {
                            name: 'x_snc_lp_bridge_run'
                            element: 'result_json'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9aa29c113ba1434e96dde36cc521b735'
                        key: {
                            name: 'x_snc_lp_bridge_review'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '9afc4f8edc764965a2bc4a0ae2d8f95f'
                        key: {
                            sys_security_acl: 'e98f6f7bce4a4f5f87fa39614882a535'
                            sys_user_role: {
                                id: '80f0991d2d484a7787decf70b3354eb7'
                                key: {
                                    name: 'x_snc_lp_bridge.requester'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '9c2be262414e456c867741eab0e66476'
                        key: {
                            name: 'x_snc_lp_bridge.reviewer'
                        }
                    },
                    {
                        table: 'sn_aia_version'
                        id: '9e56bdecbdda44439dfc1f4309be0559'
                        key: {
                            target_id: '0b88869518db54b6bdb574cb0f5d1105'
                            version_name: 'Evidence policy'
                        }
                    },
                    {
                        table: 'sn_aia_version'
                        id: 'a5e54850d9b14eb4a31c9b4549b02679'
                        key: {
                            target_id: 'a2fe91fb4b1c58e1a2e086601e116d7a'
                            version_name: 'Read-only analysis'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'a98a0e87bdb446099a509ddbc84d8132'
                        key: {
                            name: 'x_snc_lp_bridge_run'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ab9f2718173749fa83232a43ced97362'
                        key: {
                            name: 'x_snc_lp_bridge_run'
                            element: 'key_id'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'ac23a1f367b84b9fb341fd8c899242cc'
                        key: {
                            application_file: '865a5cc3b5484aaaba3232cb98543e0f'
                            source_artifact: '0caa590269a24d4caade495f1865dd63'
                        }
                    },
                    {
                        table: 'sys_agent_access_role_configuration'
                        id: 'ad9c1419d1984265a149c14f8da979d6'
                        key: {
                            agent: 'a2fe91fb4b1c58e1a2e086601e116d7a'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b256004e79db47acabd8d9abcb252193'
                        key: {
                            name: 'x_snc_lp_bridge_review'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: 'b703fb3639894a0d86a008e5a6112f6b'
                        key: {
                            name: 'x_snc_lp_bridge/main'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'b95aee6c201944dfb0469e071cbabf4d'
                        key: {
                            sys_security_acl: 'ca94ca53ccac47118a84579e7c1b19a0'
                            sys_user_role: {
                                id: '80f0991d2d484a7787decf70b3354eb7'
                                key: {
                                    name: 'x_snc_lp_bridge.requester'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b9e6a57476784fd28dce97b0b55b5168'
                        key: {
                            name: 'x_snc_lp_bridge_request'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'be8a5adbc6414f4dae9d284b4cd73cfc'
                        key: {
                            name: 'x_snc_lp_bridge_request'
                            element: 'outcome'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'c2307814b7cf42ac8914233cf67300aa'
                        key: {
                            sys_security_acl: '3f9ccba36e0347e3991abdd43fcbcaa4'
                            sys_user_role: {
                                id: '9c2be262414e456c867741eab0e66476'
                                key: {
                                    name: 'x_snc_lp_bridge.reviewer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'c8faaf06770e42a4af0152b3d6fbef39'
                        key: {
                            sys_security_acl: '029b7d57d70240eeab61d346e71f717c'
                            sys_user_role: {
                                id: '80f0991d2d484a7787decf70b3354eb7'
                                key: {
                                    name: 'x_snc_lp_bridge.requester'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'cbf10832a4264756b816e137cc5bd93a'
                        key: {
                            name: 'x_snc_lp_bridge_request'
                            element: 'stage'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'ce23b59296cf44c485be70278e7574ee'
                        key: {
                            name: 'x_snc_lp_bridge_run'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'db078505158a431aa71e9a13bb00f11d'
                        key: {
                            application_file: 'f0ed34fbf407413d9d73c7354471acd9'
                            source_artifact: '0caa590269a24d4caade495f1865dd63'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'dfa625defe7e4e7dab71f84a0386b9d8'
                        key: {
                            name: 'x_snc_lp_bridge_run'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_aia_agent_config'
                        id: 'dfb1d4eb0bdf4f33b8a740fb3845c86e'
                        key: {
                            agent: '0b88869518db54b6bdb574cb0f5d1105'
                        }
                    },
                    {
                        table: 'sn_aia_team'
                        id: 'efbedac2057a46a78cc1731df31c2e68'
                        key: {
                            name: 'Agent Interoperability Hub Reviewers'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'eff090ef80ca48ca81b6cef70ca05463'
                        key: {
                            name: 'x_snc_lp_bridge_run'
                            element: 'owner_id'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: 'f0ed34fbf407413d9d73c7354471acd9'
                        key: {
                            name: 'x_snc_lp_bridge/vendor-react-dom--37d902c4.js.map'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'fc44df6876364129b53a682e8b1717aa'
                        key: {
                            application_file: '962eee9d35324fc3b1fed5ae38f54d13'
                            source_artifact: '0caa590269a24d4caade495f1865dd63'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'ff5a3ca2b5884aceab206a5fee6ede51'
                        key: {
                            sys_security_acl: '44d01d68d358477aab6a216ee355e1ed'
                            sys_user_role: {
                                id: '80f0991d2d484a7787decf70b3354eb7'
                                key: {
                                    name: 'x_snc_lp_bridge.requester'
                                }
                            }
                        }
                    },
                ]
            }
        }
    }
}
